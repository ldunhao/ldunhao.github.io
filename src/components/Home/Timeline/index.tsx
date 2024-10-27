import { TimelineCard } from "@/components/TimelineCard";

const data = [
  {
    key: 1,
    title: "OWSE - Objects Web & Software Engineering",
    dates: {
      start: "2021",
      end: "2022",
    },
    content: `
            Responsável pela modernização e implementação de novas funcionalidades em aplicações voltadas para a logística do porto de Vila Velha ‑ES, visando aumentar a eficiência operacional e melhorar a gestão dos processos logísticos.
            Responsável pelo treinamento de estagiários, pela assistência na elaboração das sprints e pela correção de problemas em produção, garantindo a eficiência e a qualidade dos processos de desenvolvimento.
        `,
  },
  {
    key: 2,
    title: "Betha Sistemas",
    dates: {
      start: "2022",
      end: "Present",
    },
    content: `
            Implementação e manutenção de novas funcionalidades no sistema de educação e gestão escolar.
            Responsável pelo desenvolvimento de um novo dashboard para a gestão das redes de ensino dos municípios, abrangendo a construção de queries SQL otimizadas, a criação de APIs RESTful e o desenvolvimento do frontend da aplicação.
            Responsável pelo desenvolvimento de um novo aplicativo para o sistema de professores, utilizando React Native e Expo, com o objetivo de aprimorar a experiência do usuário em relação ao aplicativo anterior.
        `,
  },
];

export const HomeTimeline = () => (
  <div className="w-11/12 h-5/6 border-2 border-white flex justify-center items-center flex-col">
    <div className="flex flex-row w-2/4">
      <ol className="relative border-s border-gray-200 w-full">
        {data.map((item) => (
          <TimelineCard
            key={item.key}
            content={item.content}
            dates={item.dates}
            title={item.title}
          />
        ))}
      </ol>
    </div>
  </div>
);
