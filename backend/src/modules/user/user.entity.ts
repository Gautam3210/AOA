import {
  Column,
  Entity,
  OneToOne,
  JoinColumn,
  PrimaryGeneratedColumn,
} from 'typeorm';
import { Address } from '../address/address.entity';

@Entity('users_practice')
export class User {
  @PrimaryGeneratedColumn('uuid') // uuid
  id: string;

  @Column()
  first_name: string;

  @Column({ nullable: true })
  middle_name: string;

  @Column()
  last_name: string;

  @Column({ unique: true })
  email: string;

  @Column()
  phone: string;

  @Column()
  role: string;

  @Column()
  specialization: string;

  @OneToOne(() => Address, { cascade: true })
  @JoinColumn()
  address: Address;
}
