import asyncio

from app.utils.email import send_email


async def test_email():

    await send_email(
        subject="Test Email",
        email="YOUR_GMAIL@gmail.com",
        body="""
        <h2>Email Working Successfully 🚀</h2>

        <p>
            Your FastAPI email notification setup is working.
        </p>
        """
    )

    print("Email sent successfully")


asyncio.run(test_email())