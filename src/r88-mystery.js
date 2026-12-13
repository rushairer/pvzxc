export const MYSTERY_CHALLENGE_ID='mystery-scaredy-king';
export const MYSTERY_KING='scaredy-king',MYSTERY_QUEEN='scaredy-queen';
export const MYSTERY_PLANTS=Object.freeze([MYSTERY_KING,MYSTERY_QUEEN]);
export const isMysteryPlant=id=>MYSTERY_PLANTS.includes(id);
export const mysteryUnlocked=progress=>progress?.completedLevels?.includes(MYSTERY_CHALLENGE_ID)===true;
export const mysteryForm=(body,ingredient)=>isMysteryPlant(body)?ingredient==='sun'?MYSTERY_KING:ingredient==='hypno'?MYSTERY_QUEEN:null:null;
