import { officeSetup, wireTheCafe } from "./harborMissions";
import { logicLab } from "./logicLab";
import { missingNumbers } from "./missingNumbers";
import { phishingAttack } from "./phishingAttack";
import { restoreDigitalCity } from "./restoreDigitalCity";
import { restoreNetwork } from "./restoreNetwork";
import { smartRobot } from "./smartRobot";
import { blacklistFlood, injectionFilter, shieldUp } from "./shieldMissions";
import { spamFilter } from "./spamFilter";
import { intrusionAudit, sensorFault, subnetBranch } from "./stageIntros";
import type { LabMission } from "./types";

export * from "./types";

// All game missions. Add new ones here and list their id in curriculum.ts.
export const labMissions: LabMission[] = [logicLab, phishingAttack, missingNumbers, smartRobot, restoreNetwork, restoreDigitalCity, spamFilter, wireTheCafe, officeSetup, sensorFault, intrusionAudit, subnetBranch, shieldUp, blacklistFlood, injectionFilter];
export const getLabMission = (id: string) => labMissions.find((m) => m.id === id);

// Quiz answers are re-checked on the server before League points are given.
export const quizScore = (mission: LabMission, answers: number[]) => mission.quiz.filter((q, i) => answers[i] === q.answer).length;
