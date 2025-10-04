import { StakeholderDto } from "./StakeholderDto";
export interface InitStakeholder {
  stakeholders: StakeholderDto[];             // For selecting parent stakeholders  
  branchs: OrganizationUnit[];              // For BranchId
  departments: OrganizationUnit[];          // For DepartmentId
  positions: OrganizationUnit[];            // For PositionId

}
export interface Lookup {
  id: number;
  name: string;
}

export interface OrganizationUnit {
  id: string;
  name: string;
}
