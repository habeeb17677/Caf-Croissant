import { useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import { toast } from "sonner";
import { Calendar, Clock, Users, Mail, User, Phone } from "lucide-react";

const SERVICE_ID = "service_a717okz";
const TEMPLATE_ID = "template_jt3z8ca";
const PUBLIC_KEY = "wS4gCnkHYbtzK7Sqv";

const fields = [
  { name: "name", label: "Full Name", type: "text", icon: User },
  { name: "email", label: "Email Address", type: "email", icon: Mail },
  { name: "phone", label: "Phone Number", type: "tel", icon: Phone },
  { name: "guests", label: "Number of Guests", type: "number", icon: Users },
  { name: "date", label: "Reservation Date", type: "date", icon: Calendar },
  { name: "time", label: "Reservation Time", type: "time", icon: Clock },
] as const;

export function ReservationForm() {
  const [data, setData] = useState({ name: "", email: "", phone: "", guests: "2", date: "", time: "", message: "" });
  const [loading, setLoading] = useState(false);

  const onChange = (k: string, v: string) => setData((d) => ({ ...d, [k]: v }));

  const today = new Date().toISOString().split("T")[0];

  const onSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!data.name.trim() || !data.email.trim() || !data.phone.trim() || !data.date || !data.time) {
      toast.error("Please fill in all required fields.");
      return;
    }
    if (data.date < today) {
      toast.error("Please choose a future reservation date.");
      return;
    }
    setLoading(true);
    try {
      await emailjs.send(SERVICE_ID, TEMPLATE_ID, { ...data, type: "Reservation" }, { publicKey: PUBLIC_KEY });
      toast.success("Your table reservation has been received. We look forward to welcoming you to Cafe Croissant.");
      setData({ name: "", email: "", phone: "", guests: "2", date: "", time: "", message: "" });
    } catch (err) {
      console.error(err);
      toast.error("Something went wrong. Please call us directly: +1 786-717-7212");
    } finally {
      setLoading(false);
    }
  };

  return (
    <motion.form
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
      onSubmit={onSubmit}
      className="glass rounded-3xl p-8 md:p-10 shadow-luxury space-y-5"
    >
      <div className="text-center mb-4">
        <p className="font-script text-2xl text-gold">Reserve</p>
        <h3 className="font-display text-3xl">Your Table Awaits</h3>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {fields.map(({ name, label, type, icon: Icon }) => (
          <label key={name} className="block relative">
            <span className="text-xs uppercase tracking-widest text-muted-foreground flex items-center gap-1.5 mb-1.5">
              <Icon className="w-3 h-3" /> {label}
            </span>
            <input
              type={type}
              required
              min={name === "date" ? today : name === "guests" ? "1" : undefined}
              value={data[name as keyof typeof data]}
              onChange={(e) => onChange(name, e.target.value)}
              className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border focus:border-gold focus:shadow-gold focus:outline-none transition-all"
            />
          </label>
        ))}
      </div>
      <label className="block">
        <span className="text-xs uppercase tracking-widest text-muted-foreground mb-1.5 block">Special Requests</span>
        <textarea
          rows={3}
          value={data.message}
          onChange={(e) => onChange("message", e.target.value)}
          className="w-full px-4 py-3 rounded-xl bg-background/60 border border-border focus:border-gold focus:shadow-gold focus:outline-none transition-all resize-none"
          placeholder="Anniversary, dietary preferences, window seating..."
        />
      </label>
      <button
        disabled={loading}
        className="w-full py-4 bg-gradient-gold text-noir font-display text-lg rounded-full shadow-gold hover:shadow-luxury hover:-translate-y-0.5 transition-all disabled:opacity-60 disabled:cursor-not-allowed"
      >
        {loading ? "Sending…" : "Reserve Your Table"}
      </button>
    </motion.form>
  );
}
