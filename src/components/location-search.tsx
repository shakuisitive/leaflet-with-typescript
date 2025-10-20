import type { Place } from "../api/Place";
import { useState } from "react";

interface LocationSearchProps {
  onPlaceClick: (place: Place) => void;
}

export const LocationSearch = ({ onPlaceClick }: LocationSearchProps) => {
  const [place, setPlace] = useState<Place[]>([]);

  return <div>LocationSearch</div>;
};
