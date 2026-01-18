import "./index.css";
interface CardProps {
  text: string;
}

export const Card = ({ text }: CardProps) => {
  return <p>{text}</p>;
};
