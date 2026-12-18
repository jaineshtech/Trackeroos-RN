import { useRouter } from "expo-router";
import { useState } from "react";

export const useVehicleFormViewModel = ()=> {
    const [make, setMake] = useState('');
    const [year, setYear] = useState<number>(0);
    const [odometer, setOdometer] = useState<number>(0);
    const router = useRouter();

    const handleContinueClick = ()=> {
        console.log("make: ", make);
        console.log("year: ", year);
        console.log("odometer: ", odometer);
        router.push("/permission");
    }

     const handleBackClick = ()=> {
        router.back();
    }

    return {
        make,
        setMake,
        year,
        setYear,
        odometer,
        setOdometer,
        handleContinueClick,
        handleBackClick
    };
};