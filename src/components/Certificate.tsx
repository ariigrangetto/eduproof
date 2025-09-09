/* eslint-disable react/react-in-jsx-scope */
import "./Certificate.css";

type Info = {
  id: number;
  title: string;
  image: string;
  description: string;
};

type CertificateProp = {
  info: Info[];
};

export default function Certificate({ info }: CertificateProp) {
  return (
    <>
      <ul>
        {info.map((cert) => (
          <li key={cert.id}>
            <h1>{cert.title}</h1>
            <div className='certificate'>
              <img src={cert.image} alt={cert.title} />
              <p>{cert.description}</p>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
