// Krátké scény na dvoře: úvod před prvním během a tři konce. Každý záběr má kameru (od–do), větu a co je v něm vidět.
// kam, cil = začátek, kam2, cil2 = konec záběru (souřadnice dvora), d = vteřiny, t = titulek.
// nell: sedi | brana | pryc; smrt: brana | sedi | pryc | null (podle postupu); h = [x, z, natočení] hrdiny nebo 0; tma 0–1; zhas = zhasnuté lampy a svíce; klep = zaklepe; nit = přestřižený provázek
const PI=Math.PI;
export const SCENY={
uvod:[
{d:4.6,kam:[-2.6,1.9,-3.2],cil:[-.2,2.1,-6],kam2:[-2.2,2.0,-3.6],cil2:[-.1,2.2,-6],t:'Death was buried alive.',h:0,klep:1},
{d:4.4,kam:[8.4,2.2,1.2],cil:[-2,1.4,-7],kam2:[6.6,2.4,1.6],cil2:[-3,1.3,-7],t:'Nobody has died since.',h:0},
{d:4.8,kam:[-5.2,1.5,-1.6],cil:[-7.1,1.35,-4.7],kam2:[-5.7,1.5,-2.0],cil2:[-7.1,1.4,-4.7],t:'Nobody has got better, either.',h:0}],
konec0:[
{d:4.4,kam:[-5.5,1.6,-1.4],cil:[-7.1,1.1,-4.7],kam2:[-6.0,1.5,-1.8],cil2:[-7.1,1.0,-4.7],t:'It walked up to the yard with you, and it knocked, although the gate was open.',nell:'pryc',smrt:'pryc',h:0,klep:1},
{d:5.4,kam:[-1.2,1.7,-7.2],cil:[-3.2,1.5,-11],kam2:[-1.7,1.7,-7.6],cil2:[-3.1,1.55,-11],t:'Nell had her coat on. She asked if it was far.',nell:'brana',smrt:'brana',h:[-4.6,-9.0,2.6]},
{d:5.0,kam:[-2.0,2.2,-5.0],cil:[-3.0,1.4,-12],kam2:[-2.0,2.6,-3.8],cil2:[-3.0,1.4,-12],t:'You did not know what to do with your hands.',nell:'jde',smrt:'jde',h:[-3.6,-9.6,PI]},
{d:5.0,kam:[-4.8,2.0,1.6],cil:[-7.2,1.0,-4.4],kam2:[-4.6,2.4,2.4],cil2:[-7.2,1.1,-4.4],t:'By morning the dead lay still. All of them. At last.',nell:'pryc',smrt:'pryc',h:0,tma:.25,zhas:1}],
konec1:[
{d:4.4,kam:[-2.3,1.8,-3.4],cil:[-.2,2.0,-6],kam2:[-2.0,1.7,-3.6],cil2:[0,1.6,-5.8],t:'The string went slack, and the bell went quiet.',h:0,nit:1,smrt:'pryc'},
{d:5.0,kam:[-5.0,1.5,-1.4],cil:[-7.1,1.35,-4.7],kam2:[-5.6,1.45,-1.9],cil2:[-7.1,1.4,-4.7],t:'Nell is still in her chair. She did not ask what you did.',nit:1,smrt:'pryc',h:0},
{d:5.4,kam:[6.4,3.2,5.6],cil:[-2,1.2,-7],kam2:[7.4,4.2,8.2],cil2:[-2,1.2,-7],t:'Nobody will ever die again. They came as far as the fence, and they stayed.',nit:1,smrt:'pryc',h:[-5.4,-3.4,-2.2],tma:.5,dav:1}],
konec2:[
{d:4.6,kam:[1.9,1.7,-2.6],cil:[.6,1.5,-5],kam2:[1.6,1.7,-2.9],cil2:[.6,1.5,-5],t:'It gave you the list, and it sat down.',smrt:'sedi',h:[.0,-3.5,2.9]},
{d:5.0,kam:[-5.0,1.6,-1.6],cil:[-7.0,1.4,-4.7],kam2:[-5.5,1.5,-2.0],cil2:[-7.0,1.4,-4.7],t:'You did your own house first. You knocked three times.',smrt:'sedi',h:0,klep:1},
{d:5.4,kam:[-1.2,1.7,-7.2],cil:[-3.2,1.5,-11],kam2:[-1.7,1.7,-7.6],cil2:[-3.1,1.55,-11],t:'“I would have known that knock anywhere,” she said.',nell:'brana',smrt:'sedi',h:[-3.75,-10.6,.5]},
{d:5.2,kam:[-2.0,2.2,-5.0],cil:[-3.0,1.4,-12],kam2:[-2.0,2.7,-3.6],cil2:[-3.0,1.4,-12],t:'You did not get lost on the other side of the gate.',nell:'jde',smrt:'sedi',h:'jde'},
{d:5.6,kam:[-4.6,2.0,1.8],cil:[-6.8,1.1,-4.6],kam2:[-3.6,2.6,3.4],cil2:[-5.6,1.4,-5.4],t:'You know all the houses. You are never late.',nell:'pryc',smrt:'sedi',h:[-3,-9.4,0],den:1}]};
