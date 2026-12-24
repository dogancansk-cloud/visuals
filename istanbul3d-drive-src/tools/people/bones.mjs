// İndirgenmiş iskelet (28 kemik) ve Rocketbox (3ds Max Biped) kemik adlarına karşılığı
export const BONES = ['Pelvis', 'Spine', 'Spine1', 'Spine2', 'Neck', 'Head',
  'L_Clavicle', 'L_UpperArm', 'L_Forearm', 'L_Hand', 'L_Fing', 'L_Fing1', 'L_Thumb',
  'R_Clavicle', 'R_UpperArm', 'R_Forearm', 'R_Hand', 'R_Fing', 'R_Fing1', 'R_Thumb',
  'L_Thigh', 'L_Calf', 'L_Foot', 'L_Toe', 'R_Thigh', 'R_Calf', 'R_Foot', 'R_Toe'];
const I = (n) => BONES.indexOf(n);
export const PARENT = [-1, 0, 1, 2, 3, 4, 3, 6, 7, 8, 9, 10, 9, 3, 13, 14, 15, 16, 17, 16, 0, 20, 21, 22, 0, 24, 25, 26];
/** kaynak kemik adı (Bip01_ öneki atılmış) → indirgenmiş kemik. İlk yazılan kaynak, o kemiğin duruşunu belirler */
export const SRCB = new Map([['Pelvis', 0], ['Spine', 1], ['Spine1', 2], ['Spine2', 3], ['Neck', 4], ['Head', 5],
  ...['L', 'R'].flatMap((s) => [[`${s}_Clavicle`, I(`${s}_Clavicle`)], [`${s}_UpperArm`, I(`${s}_UpperArm`)], [`${s}_Forearm`, I(`${s}_Forearm`)], [`${s}_Hand`, I(`${s}_Hand`)],
    [`${s}_Finger2`, I(`${s}_Fing`)], [`${s}_Finger21`, I(`${s}_Fing1`)], [`${s}_Finger0`, I(`${s}_Thumb`)], [`${s}_Finger1`, I(`${s}_Fing`)], [`${s}_Finger3`, I(`${s}_Fing`)], [`${s}_Finger4`, I(`${s}_Fing`)], [`${s}_Finger11`, I(`${s}_Fing1`)], [`${s}_Finger31`, I(`${s}_Fing1`)], [`${s}_Finger41`, I(`${s}_Fing1`)],
    [`${s}_Thigh`, I(`${s}_Thigh`)], [`${s}_Calf`, I(`${s}_Calf`)], [`${s}_Foot`, I(`${s}_Foot`)], [`${s}_Toe0`, I(`${s}_Toe`)]])]);
