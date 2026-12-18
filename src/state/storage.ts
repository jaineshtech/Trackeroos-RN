import { createMMKV } from "react-native-mmkv";

const storage = createMMKV();
const storageKeys = {
    hasOnboarded: "hasOnboarded"
}

export function getHasOnboarded(): boolean {
   const hasOnboarded = storage.getBoolean(storageKeys.hasOnboarded)
     console.log("storage hasonboarded: ", hasOnboarded);

   return hasOnboarded ?? false;
}

export function setHasOnboarded(value: boolean) {
    storage.set(storageKeys.hasOnboarded, value);
}

export function clearHasOnboarded() {
    storage.remove(storageKeys.hasOnboarded);
}