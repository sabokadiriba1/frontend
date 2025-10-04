export interface StakeholderDto {
  id: number;
  titleId?: number;
  firstName: string;
  secondName?: string;
  thirdName?: string;
  businessType?: string;
  startDate?: string; // ISO string format
  createdOn: string;
  lastModified: string;
  parentId?: number;
  stakeholderUnitId?: number;
  branchId?: number;
  departmentId?: number;
  positionId?: number;
  languageId?: number;
  type: number;
}
