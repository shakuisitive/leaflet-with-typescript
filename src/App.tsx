import { LocationSearch } from "./components/location-search";
import { Map } from "./components/map";
import type { Place } from "./api/Place";
import { useState } from "react";

const App = () => {
  const [place, setPlace] = useState<null | Place>(null);

  return (
    <div className="h-screen w-screen grid grid-cols-12 border">
      <div className="col-span-3 border p-2">
        <LocationSearch onPlaceClick={(p) => setPlace(p)} />
      </div>

      <div className="col-span-9 border border-red-500">
        <Map place={place} />
      </div>
    </div>
  );
};

export default App;
