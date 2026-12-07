from database import db


class User(db.Model):
    __tablename__ = 'users'

    id                = db.Column(db.Integer, primary_key=True, autoincrement=True)
    google_id         = db.Column(db.String(255), unique=True, nullable=False)
    email             = db.Column(db.String(255), nullable=False)
    nama              = db.Column(db.String(255), default=None)
    no_whatsapp       = db.Column(db.String(20), default=None)
    photo_url         = db.Column(db.Text, default=None)
    profile_completed = db.Column(db.SmallInteger, default=0)
    created_at        = db.Column(db.TIMESTAMP, server_default=db.func.now())
    updated_at        = db.Column(db.TIMESTAMP,
                                  server_default=db.func.now(),
                                  onupdate=db.func.now())

    # Relasi ke skrining
    screenings = db.relationship('Screening', backref='user', lazy=True)

    def to_dict(self):
        return {
            'id':                self.id,
            'email':             self.email,
            'nama':              self.nama,
            'no_whatsapp':       self.no_whatsapp,
            'photo_url':         self.photo_url,
            'profile_completed': bool(self.profile_completed),
        }
