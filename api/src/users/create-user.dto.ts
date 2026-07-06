import {
  IsEmail,
  IsEnum,
  IsNotEmpty,
  IsString,
  IsOptional,
} from "class-validator";
import { UserType } from "./users.service";

// Validation rules for the POST body. ValidationPipe (set in main.ts) enforces
// these and returns a 400 automatically if the body is invalid.
export class CreateUserDto {
  @IsString()
  @IsNotEmpty()
  name: string;

  @IsEmail()
  email: string;

  @IsOptional()
  @IsString()
  phone?: string;

  @IsEnum(UserType)
  role: UserType;
}
