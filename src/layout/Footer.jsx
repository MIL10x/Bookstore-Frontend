import React from "react";
import { useBatteryStatus } from "react-haiku";

export default function Footer() {
  const { level, isCharging } = useBatteryStatus();
  return (
    <footer className=" bg-white border-t flex justify-around p-4">
      <div className=" py-4  text-sm text-gray-600">Book </div>
      <div className="py-4 text-sm text-gray-600">
        <p className="   text-sm text-gray-600">Battery Level: {level}</p>
        <p className="  text-sm text-gray-600">
          Is Battery Charging: {isCharging ? "True" : "False"}
        </p>
      </div>
    </footer>
  );
}
