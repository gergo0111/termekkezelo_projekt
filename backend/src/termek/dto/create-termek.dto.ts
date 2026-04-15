import { IsNumber, IsString, Min, Max, IsNotEmpty, IsBoolean, IsOptional } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';

export class CreateTermekDto {

       @ApiProperty()
       @IsString()
       @IsNotEmpty()
       nev: string;

       @ApiProperty()
       @IsNumber()
       @IsNotEmpty()
       ar: number;


       @ApiProperty()
       @IsNumber()
       @IsNotEmpty()
       raktari_darabszam: number;


       @ApiProperty()
       @IsString()
       @IsNotEmpty()
       szin: string;


       @ApiProperty({ minimum: 0, maximum: 10 })
       @IsNumber()
       @Min(0)
       @Max(10)
       ertekeles: number;

       @ApiProperty()
       @IsNumber()
       @IsNotEmpty()
       kiadas_eve: number;

       @ApiProperty({ required: false })
       @IsBoolean()
       @IsOptional()
       publikalt: boolean;

}
