-- Reservations are written by the admin. Public booking access was revoked
-- in 202610270001 and stays revoked.
drop trigger if exists enforce_reservation_advance on public.reservations;
