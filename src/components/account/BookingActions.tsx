"use client";

import { useState } from "react";

export function UpdateNotesForm({
  reference,
  initialNotes,
  canEdit,
}: {
  reference: string;
  initialNotes: string;
  canEdit: boolean;
}) {
  const [notes, setNotes] = useState(initialNotes);
  const [saving, setSaving] = useState(false);
  const [saved, setSaved] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function save() {
    setSaving(true);
    setSaved(false);
    setError(null);
    try {
      const res = await fetch(`/api/account/bookings/${reference}/notes`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ notes }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error || "Could not save notes.");
      else setSaved(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <label className="block text-sm font-medium text-foreground">
        Pickup hotel / special notes
        {!canEdit && <span className="ml-2 text-xs font-normal text-foreground/75">(locked — within 48h of departure)</span>}
      </label>
      <textarea
        className="mt-2 w-full rounded-[2px] border border-[var(--line)] bg-[var(--card-bg)] px-3 py-2.5 text-base sm:text-sm text-[var(--fg)] focus:border-[var(--accent)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)] disabled:bg-[var(--bg-soft)]"
        rows={3}
        value={notes}
        onChange={(e) => { setNotes(e.target.value); setSaved(false); }}
        disabled={!canEdit || saving}
        placeholder="e.g. Staying at Commodore Hotel, vegan meal required"
      />
      {canEdit && (
        <div className="mt-2 flex items-center gap-3">
          <button
            onClick={save}
            disabled={saving}
            className="anz-btn anz-btn-solid disabled:opacity-50"
          >
            {saving ? "Saving…" : "Save notes"}
          </button>
          {saved && <span className="text-sm text-[var(--accent)]">Saved</span>}
          {error && <span className="text-sm text-red-600">{error}</span>}
        </div>
      )}
    </div>
  );
}

export function CancelRequestButton({
  reference,
  hoursUntilDeparture,
}: {
  reference: string;
  hoursUntilDeparture: number;
}) {
  const [open, setOpen] = useState(false);
  const [reason, setReason] = useState("");
  const [sending, setSending] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const pct = hoursUntilDeparture > 72 ? "full" : hoursUntilDeparture > 24 ? "50%" : "no";

  async function submit() {
    setSending(true);
    setError(null);
    try {
      const res = await fetch(`/api/account/bookings/${reference}/cancel-request`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ reason }),
      });
      const d = await res.json();
      if (!res.ok) setError(d.error || "Could not send request.");
      else setDone(true);
    } catch {
      setError("Network error. Please try again.");
    } finally {
      setSending(false);
    }
  }

  if (done) {
    return (
      <p className="border border-[var(--line)] bg-[var(--bg-soft)] px-4 py-3 text-sm text-[var(--fg)]">
        Cancellation request sent. Our team will be in touch shortly.
      </p>
    );
  }

  return (
    <div>
      {!open ? (
        <button
          onClick={() => setOpen(true)}
          className="text-sm text-foreground/75 underline hover:text-red-600"
        >
          Request cancellation
        </button>
      ) : (
        <div className="border border-red-200 bg-red-50/60 p-4 space-y-3">
          <p className="text-sm font-medium text-foreground">Request cancellation</p>
          <p className="text-xs text-foreground/75">
            Refund policy: <strong>{pct} refund</strong> with {hoursUntilDeparture.toFixed(0)}h notice.
            Our team will confirm by email.
          </p>
          <textarea
            className="w-full rounded-[2px] border border-[var(--line)] bg-[var(--card-bg)] px-3 py-2 text-base sm:text-sm text-[var(--fg)] focus:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent)]"
            rows={2}
            placeholder="Reason (optional)"
            value={reason}
            onChange={(e) => setReason(e.target.value)}
          />
          {error && <p className="text-sm text-red-600">{error}</p>}
          <div className="flex gap-3">
            <button
              onClick={submit}
              disabled={sending}
              className="inline-flex min-h-11 items-center justify-center rounded-full bg-red-700 px-5 py-2 text-sm font-medium text-white transition hover:bg-red-800 disabled:opacity-50"
            >
              {sending ? "Sending…" : "Confirm request"}
            </button>
            <button onClick={() => setOpen(false)} className="text-sm text-foreground/75 hover:text-foreground">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
