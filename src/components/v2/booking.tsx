import { BookingEmail, Deposit, totalPrice, Arrival, ReportDeposit, PayGuard } from "../revision";
import { PolicyCard, MarketNotice } from "./trust";
import {
  Users,
  Minus,
  Plus,
  Lock,
  CreditCard,
  Landmark,
  Smartphone,
  Check,
  CircleX,
  Hourglass,
  CalendarCheck,
  CalendarX,
  KeyRound,
  MapPin,
  Wifi,
  Phone,
  Clock,
  Navigation,
  User,
  Receipt,
  Download,
  ChevronRight,
} from "lucide-react";
import type { ReactNode } from "react";
import { cn } from "@/lib/utils";
import { Avatar } from "@/components/kit/ui";
import { photos } from "@/lib/listings";
import { market } from "@/lib/brand";
import { Btn, Eyebrow, Input, Phone as P, Price, Tag, Nav } from "./kit";
import { tabs } from "./app";
import { Form, KV, Month, Note, Pick, Pill, Rows, Seg, Status } from "./parts";

const stay = { t: "Ocean View Serviced Loft", a: "Wuse II, Abuja", img: photos.home2 };
export function StayRow({ right }: { right?: ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-[8px] bg-background p-2.5 pr-4">
      <img src={stay.img} alt="" className="size-16 shrink-0 rounded-[6px] object-cover" />
      <div className="flex min-w-0 flex-1 flex-col gap-0.5">
        <span className="truncate text-[15px] font-semibold">{stay.t}</span>
        <span className="text-[13px] text-stone">14 – 17 Dec · 2 guests</span>
      </div>
      {right}
    </div>
  );
}
const total = <Price value={totalPrice} size="text-[18px]" />;
const breakdown: [ReactNode, ReactNode][] = [
  [
    <span key="k">
      <Price value="85,000" size="text-[14px]" className="font-normal" /> × 3 nights
    </span>,
    <Price key="a" value={totalPrice} size="text-[14px]" />,
  ],
];

export function Dates() {
  return (
    <Form
      n="60"
      label="Booking · dates"
      nav="Select dates"
      foot={
        <div className="flex w-full items-center gap-4">
          <div className="flex flex-col">
            <span className="text-[15px] font-semibold">3 nights</span>
            <span className="text-[12px] text-stone">14 – 17 Dec</span>
          </div>
          <Btn className="flex-1">Continue</Btn>
        </div>
      }
    >
      <div className="grid grid-cols-2 gap-2">
        <div className="flex flex-col rounded-[6px] bg-background p-3 ring-2 ring-ink">
          <Eyebrow className="text-[10px]">Check-in</Eyebrow>
          <span className="text-[15px] font-semibold">Sat 14 Dec</span>
        </div>
        <div className="flex flex-col rounded-[6px] bg-background p-3">
          <Eyebrow className="text-[10px]">Check-out</Eyebrow>
          <span className="text-[15px] font-semibold">Tue 17 Dec</span>
        </div>
      </div>
      <Month title="December 2026" start={1} from={14} to={17} off={[5, 6, 7, 24, 25, 26]} />
      <span className="flex items-center gap-2 text-[13px] text-stone">
        <span className="h-px w-4 bg-stone" />
        Crossed-out dates are already booked
      </span>
    </Form>
  );
}

export function Counter({ t, s, v }: { t: string; s: string; v: number }) {
  return (
    <div className="flex items-center gap-3 py-3.5">
      <div className="flex flex-1 flex-col">
        <span className="text-[15px] font-semibold">{t}</span>
        <span className="text-[13px] text-stone">{s}</span>
      </div>
      <span className="grid size-9 place-items-center rounded-[6px] border border-hairline">
        <Minus className="size-4" />
      </span>
      <span className="tnum w-6 text-center text-[16px] font-semibold">{v}</span>
      <span className="grid size-9 place-items-center rounded-[6px] border border-hairline">
        <Plus className="size-4" />
      </span>
    </div>
  );
}

export function Guests() {
  return (
    <Form
      n="61"
      label="Booking · guest details"
      nav="Guests"
      steps={[1, 3]}
      title="Who's staying?"
      foot={<Btn>Review booking</Btn>}
    >
      <div className="flex flex-col divide-y divide-hairline rounded-[8px] bg-background px-4">
        <Counter t="Adults" s="13 and over" v={2} />
        <Counter t="Children" s="2 – 12" v={0} />
      </div>
      <Input label="Lead guest" value="Tunde Adeyemi" icon={User} />
      <Input label="Phone" value={`${market.dialCode}  803 412 7790`} icon={Phone} />
      <Input label="Arrival time" value="Around 15:00" icon={Clock} />
    </Form>
  );
}

export function Summary() {
  return (
    <Form
      n="62"
      label="Booking · summary"
      nav="Review"
      steps={[2, 3]}
      title="Check and pay"
      foot={
        <PayGuard>
          <Btn icon={Lock}>Pay securely</Btn>
        </PayGuard>
      }
    >
      <StayRow />
      <KV rows={breakdown} total={["Total", total]} />
      <Deposit summary />
      <div data-destination="bookingPolicies" className="space-y-2">
        <PolicyCard />
        <span className="text-sm font-semibold underline">Damage and deposit rules</span>
      </div>
      <MarketNotice />
    </Form>
  );
}

export function Checkout() {
  return (
    <P n="63" label="Paystack checkout">
      <Nav title="Payment" />
      <div className="flex min-h-0 flex-1 flex-col gap-5 overflow-hidden px-5 pt-1 *:shrink-0">
        <div className="flex flex-col items-center gap-1 rounded-[8px] bg-background py-5">
          <span className="text-[13px] text-stone">Pay Cribbay · booking #BK-7720</span>
          {<Price value={totalPrice} size="text-[34px]" />}
          <span className="flex items-center gap-1.5 text-[12px] font-semibold text-stone">
            <Lock className="size-3.5" />
            Secured by Paystack
          </span>
        </div>
        <div className="flex flex-col gap-2">
          <Pick icon={CreditCard} t="Card" s="Visa, Mastercard, Verve" on />
          <Pick icon={Landmark} t="Bank transfer" />
          <Pick icon={Smartphone} t="USSD" />
        </div>
        <Input label="Card number" value="5399  8341  ••••  2041" icon={CreditCard} state="focus" />
        <div className="grid grid-cols-2 gap-2">
          <Input label="Expiry" value="08 / 28" />
          <Input label="CVV" value="•••" />
        </div>
      </div>
      <div className="px-5 pb-12 pt-4">
        <Btn icon={Lock}>
          Pay
          <Price lead value={totalPrice} size="text-[16px]" />
        </Btn>
      </div>
    </P>
  );
}

export function Processing() {
  return (
    <P n="64" label="Payment · processing">
      <div className="flex flex-1 flex-col items-center justify-center gap-6 px-8 text-center">
        <span className="relative grid size-24 place-items-center">
          <span className="absolute inset-0 rounded-full border-4 border-hairline" />
          <span className="absolute inset-0 rounded-full border-4 border-transparent border-t-ink" />
          <Lock className="size-8" />
        </span>
        <div className="flex flex-col gap-2">
          <span className="text-[26px] font-semibold tracking-[-0.025em]">Confirming payment</span>
          <p className="text-[15px] leading-6 text-stone">
            This usually takes a few seconds. Please don't close the app.
          </p>
        </div>
        <Pill tone="wait">Waiting for your bank</Pill>
      </div>
    </P>
  );
}

export function PaySuccess() {
  return (
    <Status
      n="65"
      label="Payment · success & receipt"
      tone="success"
      title="Payment received"
      text="We've sent your booking request to Adaeze. You'll hear back within 12 hours."
      primary="View booking"
      secondary="Download receipt"
    >
      <KV
        rows={[
          ["Receipt", "#RC-55102"],
          ["Paid with", "Mastercard •• 2041"],
          ["Date", "13 Nov 2026, 09:41"],
        ]}
        total={["Amount", total]}
      />
    </Status>
  );
}

export function PayFailed() {
  return (
    <Status
      n="66"
      label="Payment · failed"
      tone="error"
      icon={CircleX}
      title="Payment didn't go through"
      text="Your bank declined the charge. No money was taken from your account."
      primary="Try again"
      secondary="Use another method"
    >
      <Note tone="error">Reason from bank: insufficient funds or daily limit reached.</Note>
    </Status>
  );
}

export function AwaitingHost() {
  return (
    <Status
      n="67"
      label="Booking · awaiting host"
      tone="wait"
      icon={Hourglass}
      title="Waiting for Adaeze"
      text="Hosts confirm availability within 12 hours. Refund terms are pending confirmation."
      primary="Message host"
      secondary="Cancel request"
    >
      <StayRow right={<Pill tone="wait">11h left</Pill>} />
    </Status>
  );
}

export function Confirmed() {
  return (
    <Status
      n="68"
      label="Booking · confirmed"
      tone="success"
      icon={CalendarCheck}
      title="You're booked"
      text="Adaeze confirmed your stay. Check-in details unlock 24 hours before arrival."
      primary="View check-in details"
      secondary="Add to calendar"
    >
      <StayRow right={<Pill tone="success">Confirmed</Pill>} />
      <Deposit />
    </Status>
  );
}

export function Rejected() {
  return (
    <Status
      n="69"
      label="Booking · declined / cancelled"
      tone="error"
      icon={CalendarX}
      title="Host couldn't take this booking"
      text="The loft isn't available for those dates. Your full payment is being refunded."
      primary="Find similar stays"
      secondary="Track refund"
    >
      <KV
        rows={[
          ["Refund", <Price key="r" value={totalPrice} size="text-[14px]" />],
          ["To", "Mastercard •• 2041"],
          ["Expected", "3 – 5 working days"],
        ]}
      />
    </Status>
  );
}

export function Refund() {
  const s = [
    ["Refund started", "13 Nov", true],
    ["Sent to your bank", "14 Nov", true],
    ["In your account", "By 18 Nov", false],
  ] as const;
  return (
    <Form
      n="70"
      label="Refund status"
      nav="Refund"
      title={<Price value={totalPrice} size="text-[36px]" />}
      sub="Refund to Mastercard •• 2041 · #RF-1180"
    >
      <div className="flex flex-col rounded-[8px] bg-background p-4">
        {s.map(([t, d, done], i) => (
          <div key={t} className="flex gap-3">
            <div className="flex flex-col items-center">
              <span
                className={cn(
                  "grid size-6 place-items-center rounded-full",
                  done ? "bg-success text-primary-foreground" : "border-2 border-hairline",
                )}
              >
                {done && <Check className="size-3.5" strokeWidth={3} />}
              </span>
              {i < 2 && (
                <span
                  className={cn("w-0.5 flex-1", done ? "bg-success" : "bg-hairline")}
                  style={{ minHeight: 24 }}
                />
              )}
            </div>
            <div className="flex flex-col pb-4">
              <span className={cn("text-[15px] font-semibold", !done && "text-stone")}>{t}</span>
              <span className="text-[12px] text-stone">{d}</span>
            </div>
          </div>
        ))}
      </div>
      <Note>Refund timing is pending confirmation.</Note>
    </Form>
  );
}

export function Bookings() {
  const b = [
    [photos.home2, stay.t, "14 – 17 Dec", "Confirmed", "success"],
    [photos.home3, "Garden Studio, Ikeja", "2 – 4 Nov", "Completed", "muted"],
    [photos.home1, "Lekki Beach Flat", "20 – 22 Oct", "Refunded", "error"],
  ] as const;
  return (
    <Form n="71" label="Booking history" nav="" title="Bookings" dock={{ items: tabs, active: 4 }}>
      <Seg items={["Upcoming", "Past", "Cancelled"]} />
      <div className="flex flex-col gap-2">
        {b.map(([img, t, d, s, tone]) => (
          <div key={t} className="flex items-center gap-3 rounded-[8px] bg-background p-2.5 pr-4">
            <img src={img} alt="" className="size-[72px] shrink-0 rounded-[6px] object-cover" />
            <div className="flex min-w-0 flex-1 flex-col gap-1">
              <span className="truncate text-[15px] font-semibold">{t}</span>
              <span className="text-[13px] text-stone">{d}</span>
              <Pill tone={tone}>{s}</Pill>
            </div>
            <ChevronRight className="size-5 text-stone" />
          </div>
        ))}
      </div>
    </Form>
  );
}

export function BookingDetail() {
  return (
    <Form
      n="72"
      label="Booking details"
      nav="#BK-7720"
      foot={
        <>
          <Btn variant="line" className="flex-1">
            Message host
          </Btn>
          <Btn className="flex-1">Check-in</Btn>
        </>
      }
    >
      <img src={stay.img} alt="" className="h-[170px] w-full rounded-[8px] object-cover" />
      <div className="flex items-center justify-between">
        <div className="flex flex-col">
          <span className="text-[20px] font-semibold tracking-[-0.02em]">{stay.t}</span>
          <span className="text-[13px] text-stone">{stay.a}</span>
        </div>
        <Pill tone="success">Confirmed</Pill>
      </div>
      <KV
        rows={[
          ["Check-in", "Sat 14 Dec · from 14:00"],
          ["Check-out", "Tue 17 Dec · by 11:00"],
          ["Guests", "2 adults"],
        ]}
        total={["Paid", total]}
      />
      <div className="flex gap-2">
        <Tag tone="line" icon={Receipt}>
          Receipt
        </Tag>
        <Tag tone="line" icon={Download}>
          Invoice
        </Tag>
        <Tag tone="line" icon={CalendarX}>
          Cancel
        </Tag>
      </div>
      <Deposit />
      <BookingEmail />
      <ReportDeposit />
      <div data-destination="bookingPolicies">
        <PolicyCard />
        <span className="text-sm font-semibold underline">Damage and deposit rules</span>
      </div>
      <MarketNotice />
    </Form>
  );
}

export function CheckIn() {
  return (
    <Form n="73" label="Shortlet · Check-in instructions" nav="Check-in">
      <Arrival />
      <Rows
        items={[{ icon: Wifi, t: "Wi-Fi: LoftGuest", s: "Password: ocean2026", chevron: false }]}
      />
      <ReportDeposit />
    </Form>
  );
}
