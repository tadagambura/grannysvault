// What the phone's own lock is called, so Android never says "Face ID".
import { Platform } from 'react-native';

const android = Platform.OS === 'android';
export const lockTitle = android ? 'Locked with your phone’s lock' : 'Locked with Face ID';
export const lockWays = android ? 'your fingerprint, face or PIN' : 'Face ID, your fingerprint or your phone passcode';
export const unlockLabel = android ? 'Unlock with fingerprint, face or PIN' : 'Unlock with Face ID or passcode';
