"use client";

import { useEffect, useState } from "react";
import {
  collection,
  getDocs,
  orderBy,
  query,
  Timestamp,
} from "firebase/firestore";
import { db } from "@/lib/firebase";
import {
  SearchIcon,
  XIcon,
  InboxIcon,
  PhoneIcon,
  MailIcon,
  CalendarIcon,
  UserIcon,
  MessageSquareIcon,
} from "lucide-react";

interface Contact {
  id: string;
  name: string;
  email: string;
  phone: string;
  message: string;
  submittedAt: Timestamp | null;
}

export default function DashboardPage() {
  const [contacts, setContacts] = useState<Contact[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [selected, setSelected] = useState<Contact | null>(null);

  useEffect(() => {
    async function fetchContacts() {
      try {
        const q = query(
          collection(db, "contact"),
          orderBy("submittedAt", "desc")
        );
        const snapshot = await getDocs(q);
        setContacts(
          snapshot.docs.map((doc) => ({
            id: doc.id,
            name: doc.data().name ?? "",
            email: doc.data().email ?? "",
            phone: doc.data().phone ?? "",
            message: doc.data().message ?? "",
            submittedAt: doc.data().submittedAt ?? null,
          }))
        );
      } catch (err) {
        console.error("Failed to fetch contacts:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchContacts();
  }, []);

  const filtered = contacts.filter(
    (c) =>
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.email.toLowerCase().includes(search.toLowerCase()) ||
      c.phone.includes(search)
  );

  function formatDate(ts: Timestamp | null) {
    if (!ts) return "—";
    return ts.toDate().toLocaleDateString("en-IN", {
      day: "2-digit",
      month: "short",
      year: "numeric",
      hour: "2-digit",
      minute: "2-digit",
    });
  }

  return (
    <>
      {/* Top bar */}
      <header className="bg-base-white border-b border-gray-stroke px-8 py-5 flex items-center justify-between shrink-0">
        <div>
          <h1 className="font-libreBaskerville text-display-extras-20-bold text-primary-dark-g">
            Contact Submissions
          </h1>
          <p className="font-montserrat text-text-xs-regular text-text-secondary mt-0.5">
            Messages received through the website contact form
          </p>
        </div>
        <div className="flex items-center gap-2 bg-primary-dark-g text-base-white rounded-full px-4 py-2">
          <InboxIcon size={13} />
          <span className="font-montserrat text-text-xs-semibold">
            {contacts.length} submission{contacts.length !== 1 ? "s" : ""}
          </span>
        </div>
      </header>

      <main className="flex-1 px-8 py-6 overflow-auto">
        {/* Search */}
        <div className="relative max-w-sm mb-6">
          <SearchIcon
            size={15}
            className="absolute left-3.5 top-1/2 -translate-y-1/2 text-text-secondary pointer-events-none"
          />
          <input
            type="text"
            placeholder="Search name, email or phone..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-10 pr-4 py-2.5 rounded-xl border-2 border-gray-stroke bg-base-white font-montserrat text-text-sm-regular text-text-primary placeholder:text-neutral-300 focus:outline-none focus:border-primary-dark-g transition-colors"
          />
          {search && (
            <button
              onClick={() => setSearch("")}
              className="absolute right-3.5 top-1/2 -translate-y-1/2 text-text-secondary hover:text-text-primary"
            >
              <XIcon size={14} />
            </button>
          )}
        </div>

        {/* Loading */}
        {loading && (
          <div className="flex items-center justify-center py-32">
            <div className="w-8 h-8 border-2 border-primary-golden border-t-transparent rounded-full animate-spin" />
          </div>
        )}

        {/* Empty state */}
        {!loading && filtered.length === 0 && (
          <div className="flex flex-col items-center justify-center py-32 text-center">
            <div className="w-16 h-16 rounded-2xl bg-neutral-100 flex items-center justify-center mb-4">
              <InboxIcon size={28} className="text-neutral-300" />
            </div>
            <p className="font-libreBaskerville text-display-extras-16-bold text-text-secondary mb-1">
              {search ? "No results found" : "No submissions yet"}
            </p>
            <p className="font-montserrat text-text-xs-regular text-neutral-400">
              {search
                ? "Try a different search term"
                : "Contact submissions will appear here once received."}
            </p>
          </div>
        )}

        {/* Desktop Table */}
        {!loading && filtered.length > 0 && (
          <>
            <div className="hidden md:block rounded-2xl border border-gray-stroke bg-base-white overflow-hidden shadow-sm">
              <table className="w-full">
                <thead>
                  <tr className="bg-primary-dark-g">
                    <th className="text-left px-5 py-4 font-montserrat text-text-xs-semibold text-white/60 uppercase tracking-wider">
                      Name
                    </th>
                    <th className="text-left px-5 py-4 font-montserrat text-text-xs-semibold text-white/60 uppercase tracking-wider">
                      Email
                    </th>
                    <th className="text-left px-5 py-4 font-montserrat text-text-xs-semibold text-white/60 uppercase tracking-wider">
                      Phone
                    </th>
                    <th className="text-left px-5 py-4 font-montserrat text-text-xs-semibold text-white/60 uppercase tracking-wider">
                      Message
                    </th>
                    <th className="text-left px-5 py-4 font-montserrat text-text-xs-semibold text-white/60 uppercase tracking-wider">
                      Date
                    </th>
                    <th className="px-5 py-4" />
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-stroke">
                  {filtered.map((contact) => (
                    <tr
                      key={contact.id}
                      className="hover:bg-gray-light transition-colors group"
                    >
                      <td className="px-5 py-4">
                        <div className="flex items-center gap-2.5">
                          <div className="w-7 h-7 rounded-full bg-primary-dark-g/10 flex items-center justify-center shrink-0">
                            <UserIcon
                              size={12}
                              className="text-primary-dark-g"
                            />
                          </div>
                          <span className="font-montserrat text-text-sm-semibold text-text-primary whitespace-nowrap">
                            {contact.name}
                          </span>
                        </div>
                      </td>
                      <td className="px-5 py-4 font-montserrat text-text-sm-regular text-text-secondary whitespace-nowrap">
                        {contact.email}
                      </td>
                      <td className="px-5 py-4 font-montserrat text-text-sm-regular text-text-secondary whitespace-nowrap">
                        {contact.phone || "—"}
                      </td>
                      <td className="px-5 py-4 max-w-xs">
                        <span className="font-montserrat text-text-sm-regular text-text-secondary line-clamp-1">
                          {contact.message}
                        </span>
                      </td>
                      <td className="px-5 py-4 font-montserrat text-text-xs-regular text-text-secondary whitespace-nowrap">
                        {formatDate(contact.submittedAt)}
                      </td>
                      <td className="px-5 py-4">
                        <button
                          onClick={() => setSelected(contact)}
                          className="font-montserrat text-text-xs-semibold text-primary-nude-g border border-primary-nude-g/30 rounded-lg px-3 py-1.5 hover:bg-primary-nude-g hover:text-white hover:border-primary-nude-g transition-all opacity-0 group-hover:opacity-100"
                        >
                          View
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="md:hidden space-y-3">
              {filtered.map((contact) => (
                <div
                  key={contact.id}
                  className="bg-base-white rounded-2xl border border-gray-stroke p-5 shadow-sm"
                >
                  <div className="flex items-start justify-between gap-3 mb-4">
                    <div className="flex items-center gap-3">
                      <div className="w-9 h-9 rounded-full bg-primary-dark-g flex items-center justify-center shrink-0">
                        <UserIcon size={14} className="text-primary-golden" />
                      </div>
                      <h3 className="font-libreBaskerville text-display-extras-16-bold text-primary-dark-g">
                        {contact.name}
                      </h3>
                    </div>
                    <button
                      onClick={() => setSelected(contact)}
                      className="shrink-0 font-montserrat text-text-xs-semibold text-primary-nude-g border border-primary-nude-g/40 rounded-lg px-3 py-1.5 hover:bg-primary-nude-g hover:text-white transition-all"
                    >
                      View
                    </button>
                  </div>
                  <div className="space-y-2">
                    <div className="flex items-center gap-2 text-text-secondary">
                      <MailIcon size={12} className="shrink-0" />
                      <span className="font-montserrat text-text-xs-regular truncate">
                        {contact.email}
                      </span>
                    </div>
                    {contact.phone && (
                      <div className="flex items-center gap-2 text-text-secondary">
                        <PhoneIcon size={12} className="shrink-0" />
                        <span className="font-montserrat text-text-xs-regular">
                          {contact.phone}
                        </span>
                      </div>
                    )}
                    <div className="flex items-center gap-2 text-text-secondary">
                      <CalendarIcon size={12} className="shrink-0" />
                      <span className="font-montserrat text-text-xs-regular">
                        {formatDate(contact.submittedAt)}
                      </span>
                    </div>
                  </div>
                  <div className="mt-3 pt-3 border-t border-gray-stroke flex items-start gap-2 text-text-secondary">
                    <MessageSquareIcon size={12} className="shrink-0 mt-0.5" />
                    <p className="font-montserrat text-text-xs-regular line-clamp-2">
                      {contact.message}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </>
        )}
      </main>

      {/* Detail Modal */}
      {selected && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          style={{ backgroundColor: "rgba(4, 61, 60, 0.7)" }}
          onClick={() => setSelected(null)}
        >
          <div
            className="bg-base-white rounded-2xl shadow-2xl w-full max-w-lg overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Modal header */}
            <div className="bg-primary-dark-g px-6 py-5 flex items-start justify-between gap-4">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-primary-golden/20 flex items-center justify-center shrink-0">
                  <UserIcon size={16} className="text-primary-golden" />
                </div>
                <div>
                  <h2 className="font-libreBaskerville text-display-extras-18-bold text-base-white leading-tight">
                    {selected.name}
                  </h2>
                  <p className="font-montserrat text-text-xs-regular text-primary-golden mt-0.5">
                    {formatDate(selected.submittedAt)}
                  </p>
                </div>
              </div>
              <button
                onClick={() => setSelected(null)}
                className="text-white/50 hover:text-white transition-colors mt-0.5 shrink-0"
              >
                <XIcon size={18} />
              </button>
            </div>

            {/* Modal body */}
            <div className="px-6 py-5 space-y-5">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-gray-light rounded-xl px-4 py-3.5 border border-gray-stroke">
                  <p className="font-montserrat text-text-xs-semibold text-text-secondary uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <MailIcon size={10} />
                    Email
                  </p>
                  <p className="font-montserrat text-text-sm-semibold text-text-primary break-all">
                    {selected.email}
                  </p>
                </div>
                <div className="bg-gray-light rounded-xl px-4 py-3.5 border border-gray-stroke">
                  <p className="font-montserrat text-text-xs-semibold text-text-secondary uppercase tracking-wider mb-1.5 flex items-center gap-1.5">
                    <PhoneIcon size={10} />
                    Phone
                  </p>
                  <p className="font-montserrat text-text-sm-semibold text-text-primary">
                    {selected.phone || "Not provided"}
                  </p>
                </div>
              </div>

              <div>
                <p className="font-montserrat text-text-xs-semibold text-text-secondary uppercase tracking-wider mb-2.5 flex items-center gap-1.5">
                  <MessageSquareIcon size={10} />
                  Message
                </p>
                <div className="bg-gray-light rounded-xl px-5 py-4 border border-gray-stroke min-h-[100px]">
                  <p className="font-montserrat text-text-sm-regular text-text-primary leading-relaxed whitespace-pre-wrap">
                    {selected.message}
                  </p>
                </div>
              </div>
            </div>

            {/* Modal footer */}
            <div className="px-6 py-4 bg-gray-light border-t border-gray-stroke flex items-center justify-between">
              <a
                href={`mailto:${selected.email}`}
                className="font-montserrat text-text-sm-semibold text-primary-nude-g border border-primary-nude-g/30 rounded-xl px-5 py-2.5 hover:bg-primary-nude-g hover:text-white hover:border-primary-nude-g transition-all"
              >
                Reply via Email
              </a>
              <button
                onClick={() => setSelected(null)}
                className="font-montserrat text-text-sm-semibold text-primary-dark-g bg-primary-golden rounded-xl px-5 py-2.5 hover:opacity-90 transition-opacity"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
