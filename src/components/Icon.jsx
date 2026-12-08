import {
  Layers, FileText, Cable, SlidersHorizontal, UserRound, CreditCard, MessageCircle, FlaskConical,
  Network, Hospital, MapPinned, Search, Crosshair, PenTool, Plug, Sprout, BrainCircuit, TrendingUp,
  Shuffle, Link2, Globe2, HeartHandshake, Circle,
} from 'lucide-react';

// Naya icon chahiye? lucide.dev se naam dekh kar yahan import + map mein add karein
const MAP = {
  Layers, FileText, Cable, SlidersHorizontal, UserRound, CreditCard, MessageCircle, FlaskConical,
  Network, Hospital, MapPinned, Search, Crosshair, PenTool, Plug, Sprout, BrainCircuit, TrendingUp,
  Shuffle, Link2, Globe2, HeartHandshake,
};

export default function Icon({ name, size = 24, ...rest }) {
  const Cmp = MAP[name] || Circle;
  return <Cmp size={size} {...rest} />;
}
