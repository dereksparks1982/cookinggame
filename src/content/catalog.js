// Original experimental defaults; NOT measured food properties or recipe instructions.
export const VERSION = "0.0.1";
const templates = {
  meat: {
    title: "Meat heat transfer", equipment: "Pan", process: "heat",
    description: "Compare thickness, surface heat and core response. Residual heat continues after removal.",
    parameters: [
      {key:"thickness", label:"Thickness", unit:"cm", min:0.5, max:8, step:0.5, value:3},
      {key:"initialTemp", label:"Initial temperature", unit:"°C", min:4, max:25, step:1, value:18}
    ],
    heat: {min:20,max:250,step:5,value:165},
    provenance: {status:"illustrative", source:"Original uncalibrated two-node model; see docs/SOURCES.md"}
  },
  sugar: {
    title: "Sugar reduction", equipment: "Saucepan", process: "concentration",
    description: "Explore how the sugar/water ratio and heating interact. The burn proxy is illustrative, not a reliable candy-stage measure.",
    parameters:[
      {key:"sugar",label:"Sugar",unit:"g",min:25,max:400,step:5,value:200},
      {key:"water",label:"Water",unit:"g",min:10,max:300,step:5,value:80}
    ],
    heat:{min:20,max:250,step:5,value:160},
    provenance:{status:"illustrative",source:"Original heuristic concentration model; see docs/SOURCES.md"}
  },
  dough: {
    title:"Dough proofing", equipment:"Proofing station",process:"fermentation",
    description:"Compare yeast, hydration and warmth over time. This is an uncalibrated volume proxy, not a bread recipe.",
    parameters:[
      {key:"flour",label:"Flour",unit:"g",min:100,max:500,step:25,value:250},
      {key:"water",label:"Water",unit:"g",min:0,max:400,step:5,value:160},
      {key:"yeast",label:"Yeast",unit:"g",min:0,max:20,step:1,value:5}
    ],
    heat:{min:15,max:65,step:1,value:28},
    provenance:{status:"illustrative",source:"Original heuristic volume model; see docs/SOURCES.md"}
  }
};
function deepFreeze(object) {
  for (const value of Object.values(object)) if(value && typeof value==="object") deepFreeze(value);
  return Object.freeze(object);
}
export const EXPERIMENTS=deepFreeze(templates);
