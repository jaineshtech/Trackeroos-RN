
import { Tabs } from 'expo-router';


export default function Tablayout() {
   return (
     <Tabs>
        <Tabs.Screen name="index" options={ {title: "Home"} }/>
        <Tabs.Screen name="trips" options={ {title: "trips"} }/>
        <Tabs.Screen name="reports" options={ {title: "reports"} }/>
        <Tabs.Screen name="settings" options={ {title: "settings"} }/>
    </Tabs>
   );
}