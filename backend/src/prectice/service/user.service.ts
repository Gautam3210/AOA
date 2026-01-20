import { Injectable } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { User } from '../entity/user.entity';
import { Address } from '../entity/address.entity';
import { CreateUserDto } from '../dto/user.dto';

@Injectable()
export class UserService {
  constructor(
    @InjectRepository(User)
    private readonly userRepository: Repository<User>,

    @InjectRepository(Address)
    private readonly addressRepository: Repository<Address>,
  ) {}

  async createUser(createUserDto: CreateUserDto): Promise<User> {
    const address = this.addressRepository.create({
      house_no: createUserDto.address.houseNo,
      street: createUserDto.address.street,
      city: createUserDto.address.city,
      state: createUserDto.address.state,
      country: createUserDto.address.country,
      zipcode: createUserDto.address.zipcode,
    });

    const user = this.userRepository.create({
      first_name: createUserDto.firstName,
      middle_name: createUserDto.middleName,
      last_name: createUserDto.lastName,
      email: createUserDto.email,
      phone: `${createUserDto.phone.countryCode} ${createUserDto.phone.number}`,
      role: createUserDto.role,
      specialization: createUserDto.specialization,
      address,
    });

    return this.userRepository.save(user);
  }
}
