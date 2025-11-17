import { GoogleMap, useLoadScript } from "@react-google-maps/api";

export default function App() {
  const { isLoaded } = useLoadScript({
    googleMapsApiKey: "AIzaSyBPy_1P3mgTXSUSlcQe30Eqb8J_tMmn_Ig", // GANTI KEY GOOGLE MAPS ANDA
  });

  if (!isLoaded) return <div>Loading...</div>;

  return (
    <GoogleMap
      zoom={12}
      center={{ lat: -6.2, lng: 106.816666 }} // Jakarta Contoh
      mapContainerStyle={{ width: "100%", height: "100vh" }}
    />
  );
}
