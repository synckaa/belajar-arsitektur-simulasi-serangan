import type { Visual } from '../data/types';
import { NetworkMap } from './NetworkMap';
import { DarpaGap, IsolationBoard, RiskBoard, ScopeBoard } from './ConceptBoards';
import { AddressBoard, HardwareBoard, StackBoard, VmGrid } from './InfraBoards';
import { ActivityCalendar, ActivityDay, SensorGraph, SyncJoin } from './SensorBoards';
import { AttackChain, ScenarioCards, VariantsBoard } from './AttackBoards';
import {
  ChecklistBoard,
  GanttBoard,
  KeyEvents,
  LabelPipeline,
  QcBoard,
  QcLedger,
  Readiness,
} from './ProcessBoards';

export function Diagram({ visual, step }: { visual: Visual; step: number }) {
  switch (visual.kind) {
    case 'darpa':
      return <DarpaGap step={step} />;
    case 'scope':
      return <ScopeBoard step={step} />;
    case 'network':
      return <NetworkMap mode={visual.mode} step={step} />;
    case 'hardware':
      return <HardwareBoard step={step} />;
    case 'stack':
      return <StackBoard step={step} />;
    case 'vms':
      return <VmGrid step={step} />;
    case 'addresses':
      return <AddressBoard step={step} />;
    case 'sensorgraph':
      return <SensorGraph step={step} />;
    case 'sync':
      return <SyncJoin step={step} />;
    case 'calendar':
      return <ActivityCalendar step={step} />;
    case 'day':
      return <ActivityDay step={step} />;
    case 'scenarios':
      return <ScenarioCards step={step} />;
    case 'chain':
      return <AttackChain scenario={visual.scenario} step={step} />;
    case 'variants':
      return <VariantsBoard step={step} />;
    case 'labeling':
      return <LabelPipeline step={step} />;
    case 'keyevents':
      return <KeyEvents step={step} />;
    case 'gantt':
      return <GanttBoard step={step} />;
    case 'qc':
      return <QcBoard step={step} />;
    case 'qcLedger':
      return <QcLedger step={step} />;
    case 'isolation':
      return <IsolationBoard step={step} />;
    case 'risk':
      return <RiskBoard step={step} />;
    case 'checklist':
      return <ChecklistBoard step={step} />;
    case 'readiness':
      return <Readiness step={step} />;
    default:
      return null;
  }
}
