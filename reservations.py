from flask import Blueprint, request, jsonify
from models.database import db, TimeSlot, Reservation, Waitlist
import jwt

slots_bp = Blueprint('slots', __name__)
reservations_bp = Blueprint('reservations', __name__)
waitlist_bp = Blueprint('waitlist', __name__)
SECRET_KEY = 'your-secret-key-here'

def get_user_id(request):
    token = request.headers.get('Authorization', '').replace('Bearer ', '')
    payload = jwt.decode(token, SECRET_KEY, algorithms=['HS256'])
    return payload['user_id']

# --- SLOTS ---
@slots_bp.route('/', methods=['GET'])
def get_slots():
    slots = TimeSlot.query.all()
    return jsonify([{
        'id': s.id,
        'date': str(s.date),
        'start_time': str(s.start_time),
        'end_time': str(s.end_time),
        'capacity': s.capacity,
        'available_spots': s.available_spots,
        'is_full': s.is_full
    } for s in slots]), 200

# --- RESERVATIONS ---
@reservations_bp.route('/', methods=['POST'])
def create_reservation():
    user_id = get_user_id(request)
    slot_id = request.get_json().get('slot_id')
    slot = TimeSlot.query.get_or_404(slot_id)

    # Check if user already has a reservation for this slot
    existing = Reservation.query.filter_by(user_id=user_id, slot_id=slot_id, active=True).first()
    if existing:
        return jsonify({'error': 'Already reserved this slot'}), 400

    if slot.is_full:
        return jsonify({'error': 'Slot is full', 'waitlist_available': True}), 400

    reservation = Reservation(user_id=user_id, slot_id=slot_id)
    db.session.add(reservation)
    db.session.commit()
    return jsonify({'message': 'Reservation created', 'id': reservation.id}), 201

@reservations_bp.route('/<int:id>', methods=['DELETE'])
def cancel_reservation(id):
    user_id = get_user_id(request)
    reservation = Reservation.query.get_or_404(id)

    if reservation.user_id != user_id:
        return jsonify({'error': 'Unauthorized'}), 403

    reservation.active = False
    db.session.commit()

    # Promote first person on waitlist
    next_in_line = Waitlist.query.filter_by(slot_id=reservation.slot_id).order_by(Waitlist.position).first()
    if next_in_line:
        new_reservation = Reservation(user_id=next_in_line.user_id, slot_id=next_in_line.slot_id)
        db.session.add(new_reservation)
        db.session.delete(next_in_line)
        db.session.commit()

    return jsonify({'message': 'Reservation cancelled'}), 200

# --- WAITLIST ---
@waitlist_bp.route('/', methods=['POST'])
def join_waitlist():
    user_id = get_user_id(request)
    slot_id = request.get_json().get('slot_id')

    existing = Waitlist.query.filter_by(user_id=user_id, slot_id=slot_id).first()
    if existing:
        return jsonify({'error': 'Already on waitlist'}), 400

    position = Waitlist.query.filter_by(slot_id=slot_id).count() + 1
    entry = Waitlist(user_id=user_id, slot_id=slot_id, position=position)
    db.session.add(entry)
    db.session.commit()
    return jsonify({'message': 'Added to waitlist', 'position': position}), 201
