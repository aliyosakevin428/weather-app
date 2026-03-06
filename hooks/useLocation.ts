import * as Location from "expo-location";
import { useEffect, useState } from "react";
import { Platform } from "react-native";

export function useLocation() {
  const [location, setLocation] = useState<any>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  useEffect(() => {
    async function getLocation() {
      try {
        if (Platform.OS === "web") {
          navigator.geolocation.getCurrentPosition(
            (pos) => {
              setLocation({
                latitude: pos.coords.latitude,
                longitude: pos.coords.longitude,
              });
            },
            (err) => setErrorMsg(err.message),
          );
        } else {
          let { status } = await Location.requestForegroundPermissionsAsync();

          if (status !== "granted") {
            setErrorMsg("Permission denied");
            return;
          }

          let loc = await Location.getCurrentPositionAsync({});
          setLocation(loc.coords);
        }
      } catch (err) {
        console.log(err);
      }
    }

    getLocation();
  }, []);

  return { location, errorMsg };
}
