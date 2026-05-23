from fastapi_mail import (
    FastMail,
    MessageSchema,
    ConnectionConfig
)

conf = ConnectionConfig(
    MAIL_USERNAME="sarathkumarrk9@gmail.com",
    MAIL_PASSWORD="mjgtyagnzmlcfgjt",
    MAIL_FROM="sarathkumarrk9@gmail.com",
    MAIL_PORT=587,
    MAIL_SERVER="smtp.gmail.com",
    MAIL_STARTTLS=True,
    MAIL_SSL_TLS=False,
    USE_CREDENTIALS=True
)


async def send_email(
    subject: str,
    email: str,
    body: str
):

    message = MessageSchema(
        subject=subject,
        recipients=[email],
        body=body,
        subtype="html"
    )

    fm = FastMail(conf)

    await fm.send_message(message)