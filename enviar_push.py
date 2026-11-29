# -*- coding: utf-8 -*-
"""
Envia a notificação push para todos os aparelhos cadastrados em pushTokens (Firestore).

Roda no GitHub Actions (workflow enviar-push.yml), disparado pelo painel.
Também dá para rodar no seu PC:
    python enviar_push.py --titulo "Oi" --mensagem "Teste" --credenciais chave.json

A chave de serviço NUNCA fica no código: vem da variável FIREBASE_SERVICE_ACCOUNT
(Secret do GitHub) ou do arquivo informado em --credenciais.
"""
import argparse
import json
import os
import re
import sys

import firebase_admin
from firebase_admin import credentials, firestore, messaging


def credencial(caminho):
    bruto = os.environ.get("FIREBASE_SERVICE_ACCOUNT", "").strip()
    if bruto:
        return credentials.Certificate(json.loads(bruto))
    if caminho:
        return credentials.Certificate(caminho)
    sys.exit("Falta a chave de serviço (Secret FIREBASE_SERVICE_ACCOUNT ou --credenciais).")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--titulo", default=os.environ.get("TITULO", ""))
    ap.add_argument("--mensagem", default=os.environ.get("MENSAGEM", ""))
    ap.add_argument("--link", default=os.environ.get("LINK", ""))
    ap.add_argument("--icone", default=os.environ.get("ICONE", ""))
    ap.add_argument("--envio-id", default=os.environ.get("ENVIO_ID", ""))
    ap.add_argument("--credenciais", default="")
    a = ap.parse_args()

    titulo, mensagem = a.titulo.strip()[:65], a.mensagem.strip()[:200]
    link = a.link.strip()
    icone = a.icone.strip()
    if not titulo or not mensagem:
        sys.exit("Título e mensagem são obrigatórios.")
    if link and not re.match(r"^https://\S+$", link):
        sys.exit("O link precisa começar com https://")
    if icone and not re.match(r"^https://\S+$", icone):
        icone = ""
    envio_id = a.envio_id.strip()
    if envio_id and not re.match(r"^[A-Za-z0-9-]{8,64}$", envio_id):
        sys.exit("envio_id inválido.")

    firebase_admin.initialize_app(credencial(a.credenciais))
    db = firestore.client()
    log = db.collection("pushEnvios").document(envio_id) if envio_id else None

    def registrar(**campos):
        if log is not None:
            log.set(campos, merge=True)

    try:
        # um aparelho pode ter mais de um documento (ex.: dados do navegador limpos): envia 1 vez por token
        por_token = {}
        for d in db.collection("pushTokens").stream():
            t = (d.to_dict() or {}).get("token")
            if isinstance(t, str) and t:
                por_token.setdefault(t, []).append(d.reference)
        tokens = list(por_token)
        print(f"{len(tokens)} aparelho(s) cadastrado(s).")
        if not tokens:
            registrar(status="concluido", total=0, enviados=0, falhas=0, removidos=0,
                      concluido=firestore.SERVER_TIMESTAMP)
            return

        webpush = messaging.WebpushConfig(
            notification=messaging.WebpushNotification(icon=icone or None),
            fcm_options=messaging.WebpushFCMOptions(link=link) if link else None,
        )
        enviados = falhas = removidos = 0
        for i in range(0, len(tokens), 500):  # limite do FCM por chamada
            lote = tokens[i:i + 500]
            msg = messaging.MulticastMessage(
                tokens=lote,
                notification=messaging.Notification(title=titulo, body=mensagem),
                webpush=webpush,
            )
            resp = messaging.send_each_for_multicast(msg)
            for t, r in zip(lote, resp.responses):
                if r.success:
                    enviados += 1
                    continue
                falhas += 1
                # aparelho que desinstalou/revogou: limpa para não tentar de novo
                if isinstance(r.exception, (messaging.UnregisteredError, messaging.SenderIdMismatchError)):
                    for ref in por_token[t]:
                        ref.delete()
                    removidos += 1
                else:
                    print("Falha:", type(r.exception).__name__, r.exception)
        print(f"Enviados: {enviados} · falhas: {falhas} · removidos: {removidos}")
        registrar(status="concluido", total=len(tokens), enviados=enviados, falhas=falhas,
                  removidos=removidos, concluido=firestore.SERVER_TIMESTAMP)
    except Exception as e:  # mostra o erro no painel e no log do GitHub
        registrar(status="erro", erro=f"{type(e).__name__}: {e}"[:300],
                  concluido=firestore.SERVER_TIMESTAMP)
        raise


if __name__ == "__main__":
    main()
