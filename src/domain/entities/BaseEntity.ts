import { v4 as uuidv4 } from 'uuid';

export abstract class BaseEntity {
  public readonly id: string;
  public readonly createdAt: Date;
  public updatedAt: Date;
  public readonly isActive: boolean;

  constructor(props: {
    id?: string;
    createdAt?: Date;
    updatedAt?: Date;
    isActive?: boolean;
  }) {
    this.id = props.id || uuidv4();
    this.createdAt = props.createdAt || new Date();
    this.updatedAt = props.updatedAt || new Date();
    this.isActive = props.isActive !== undefined ? props.isActive : true;
  }

  protected touch(): void {
    this.updatedAt = new Date();
  }

  public equals(entity: BaseEntity): boolean {
    return this.id === entity.id;
  }

  public toJSON(): any {
    return {
      id: this.id,
      createdAt: this.createdAt,
      updatedAt: this.updatedAt,
      isActive: this.isActive,
    };
  }
}