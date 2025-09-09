/* eslint-disable react/react-in-jsx-scope */
import "./App.css";
import Certificate from "./components/Certificate.tsx";

function App() {
  const certificateInfo = [
    {
      id: 1,
      title: "Introducción a la Programación",
      description:
        "Participé en el curso Introducción a la Programación, donde afiancé y puse a prueba mis primeros conocimientos en el mundo de la programación. Este curso fue uno de los requisitos iniciales para avanzar al siguiente nivel: el curso de Node.js de Digitalers IT, el cual estoy realizando actualmente tras aprobar los exámenes correspondientes. ",
      image:
        "public/Certificado-Introducción-a-la-Programación-EducaciónIT (3).png",
    },
    {
      id: 2,
      title: "Inglés EF SET",
      description:
        "Realicé el certificado EF SET de 50 minutos, evaluando mi nivel de inglés en las áreas de lectura y comprensión. Mi siguiente objetivo es completar la versión de 90 minutos, que incluye también habilidades de gramática. Mi pasión por este idioma, junto con su alta demanda en el mundo profesional, me impulsa a seguir perfeccionándolo constantemente.",
      image: "public/Certificado-Ingles-EFSET.png",
    },
    {
      id: 3,
      title: "Claves para el armado de CV y Perfil Laboral",
      description:
        "Digitalers IT me permitió participar en este curso con la intervención de una Recruiter, quien compartió valiosos conocimientos sobre el mercado laboral actual. Durante la capacitación aprendimos cómo destacar nuestras habilidades, preparar un perfil competitivo y afrontar con confianza el proceso de selección. Esta experiencia me brindó una visión más clara sobre las demandas del mundo laboral y cómo alinear mi crecimiento profesional con ellas.",
      image:
        "public/Certificado-Claves-para-el-Armado-de-CV-y-Perfil-Laboral-EducaciónIT.png",
    },
  ];
  return (
    <>
      <article>
        <Certificate info={certificateInfo} />
      </article>
    </>
  );
}

export default App;
