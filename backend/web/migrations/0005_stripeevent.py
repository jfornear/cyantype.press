from django.db import migrations, models


class Migration(migrations.Migration):

    dependencies = [
        ('web', '0004_mailinglist'),
    ]

    operations = [
        migrations.CreateModel(
            name='StripeEvent',
            fields=[
                ('id', models.BigAutoField(auto_created=True, primary_key=True, serialize=False, verbose_name='ID')),
                ('event_id', models.CharField(max_length=64, unique=True)),
                ('event_type', models.CharField(max_length=128)),
                ('received_at', models.DateTimeField(auto_now_add=True)),
            ],
        ),
    ]
