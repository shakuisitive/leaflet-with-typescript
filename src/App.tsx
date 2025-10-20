import { LocationSearch } from "./components/location-search";
import { Map } from "./components/map";
import type { Place } from "./api/Place";
import { useState } from "react";

const App = () => {
  const [place, setPlace] = useState<null | Place>(null);

  const onPlaceClick = (place: Place) => setPlace(place);

  return (
    <div className="h-screen w-screen grid grid-cols-12 ">
      <div className="col-span-3  p-2">
        <LocationSearch onPlaceClick={onPlaceClick} />
      </div>

      <div className="col-span-9 ">
        <Map place={place} />
      </div>
    </div>
  );
};

export default App;
