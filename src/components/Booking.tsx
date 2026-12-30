import { BookingForm } from "./BookingForm";

const steps = [
  "بتملا الفورم وتبعت الرسالة على واتساب.",
  "بنكلمك نفهم البيزنس وهدفك.",
  "بنقولك نبدأ منين، حتى لو مش هنشتغل سوا.",
];

export function Booking() {
  return (
    <section id="booking" className="bg-navy py-20 text-white md:py-28">
      <div className="wrap grid gap-12 lg:grid-cols-2 lg:gap-20">
        <div>
          <h2 className="section-title">احجز استشارة مجانية</h2>
          <p className="mt-4 max-w-[32rem] text-lg text-mist">
            مكالمة من غير التزام، تخرج منها عارف الخطوة الجاية لتسويق شغلك.
          </p>
          <ol className="mt-10 grid gap-6">
            {steps.map((s, i) => (
              <li key={s} className="flex items-baseline gap-4 text-lg">
                <span className="text-3xl font-bold text-orange">{i + 1}</span>
                {s}
              </li>
            ))}
          </ol>
        </div>
        <BookingForm />
      </div>
    </section>
  );
}
