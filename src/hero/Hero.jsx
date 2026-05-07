import RenderHeader, {
  useSavedClients,
} from "../components/header/RenderHeader";
import RenderData from "../components/display/RenderData";
import "./Hero.css";

function Hero() {
  const [clientsList, setClientsList, addId] = useSavedClients();

  return (
    <div className="hero">
      <RenderHeader clientsList={clientsList} addId={addId} />
      <RenderData clientsList={clientsList} setClientsList={setClientsList} />
    </div>
  );
}

export default Hero;
