CREATE TABLE seat (
  event_id    integer NOT NULL,
  label       text NOT NULL,
  held_by     text,
  held_until  timestamptz,
  sold_to     text,
  PRIMARY KEY (event_id, label)
);
