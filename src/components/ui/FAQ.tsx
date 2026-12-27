import type { FAQ } from "@/lib/faq";

export default function _FAQ({ questions }: { questions: FAQ[] }) {
  return (
    <div className="space-y-1">
      {questions.map((item) => (
        <details key={item.id} id={item.id} className="group scroll-mt-28">
          <summary className="cursor-pointer marker:text-orange-600 hover:underline py-3 text-lg">
            {item.question}
          </summary>
          <div className="max-w-3xl pb-6 text-base leading-8 muted">
            <p>{item.answer}</p>
            {item.source && (
              <a
                href={item.source.href}
                className="mt-3 inline-block link text-sm"
              >
                {item.source.label}
              </a>
            )}
          </div>
        </details>
      ))}
    </div>
  );
}
