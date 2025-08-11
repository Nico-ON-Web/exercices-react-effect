import { useState } from "react";

export default function Accordion() {
  const [openIndex, setOpenIndex] = useState(null);

  const items = [
    { title: "Section 1", content: "Contenu de la section 1Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum aliquid culpa facere amet vel ad, autem quidem voluptate consequatur ipsum, eveniet et quod dolore? Itaque accusantium nemo eligendi tempora id." },
    { title: "Section 2", content: "Contenu de la section 2 Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum aliquid culpa facere amet vel ad, autem quidem voluptate consequatur ipsum, eveniet et quod dolore? Itaque accusantium nemo eligendi tempora id." },
    { title: "Section 3", content: "Contenu de la section 3 Lorem ipsum dolor sit amet consectetur adipisicing elit. Earum aliquid culpa facere amet vel ad, autem quidem voluptate consequatur ipsum, eveniet et quod dolore? Itaque accusantium nemo eligendi tempora id." },
  ];

  const toggle = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <div className="">
      {items.map((item, index) => (
        <div key={index} className="accordeon-item">
          <h3
            onClick={() => toggle(index)}
            className=""
          >
            {item.title}
            <span>{openIndex === index ? "−" : "+"}</span>
          </h3>
          {openIndex === index && (
            <p>{item.content}</p>
          )}
        </div>
      ))}
    </div>
  );
}