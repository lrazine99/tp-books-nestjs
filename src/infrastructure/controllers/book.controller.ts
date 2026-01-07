import {
  Controller,
  Get,
  Post,
  Put,
  Delete,
  Body,
  Param,
  HttpCode,
  HttpStatus,
  UseGuards,
  Request,
} from '@nestjs/common';
import {
  ApiTags,
  ApiOperation,
  ApiResponse,
  ApiBearerAuth,
  ApiParam,
} from '@nestjs/swagger';
import { CreateBookUseCase } from '../../application/use-cases/create-book.use-case';
import { GetBooksUseCase } from '../../application/use-cases/get-books.use-case';
import { GetBookUseCase } from '../../application/use-cases/get-book.use-case';
import { UpdateBookUseCase } from '../../application/use-cases/update-book.use-case';
import { DeleteBookUseCase } from '../../application/use-cases/delete-book.use-case';
import { CreateBookDto } from '../../application/dtos/create-book.dto';
import { UpdateBookDto } from '../../application/dtos/update-book.dto';
import { BookResponseDto } from '../../application/dtos/book-response.dto';
import { JwtAuthGuard } from '../guards/jwt-auth.guard';
import { RolesGuard } from '../guards/roles.guard';
import { Roles } from '../decorators/roles.decorator';
import { UserRole } from '../../core/value-objects/user-role';
import type { RequestWithUser } from '../types/request.types';

@ApiTags('books')
@Controller('books')
@UseGuards(JwtAuthGuard, RolesGuard)
@ApiBearerAuth('JWT-auth')
export class BookController {
  constructor(
    private readonly createBookUseCase: CreateBookUseCase,
    private readonly getBooksUseCase: GetBooksUseCase,
    private readonly getBookUseCase: GetBookUseCase,
    private readonly updateBookUseCase: UpdateBookUseCase,
    private readonly deleteBookUseCase: DeleteBookUseCase,
  ) {}

  @Post()
  @HttpCode(HttpStatus.CREATED)
  @Roles(UserRole.ADMIN, UserRole.CLASSIC)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Créer un nouveau livre' })
  @ApiResponse({
    status: 201,
    description: 'Livre créé avec succès',
    type: BookResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Non authentifié' })
  async create(
    @Body() createBookDto: CreateBookDto,
    @Request() req: RequestWithUser,
  ) {
    const book = await this.createBookUseCase.execute(
      req.user.userId,
      createBookDto,
    );
    return BookResponseDto.fromEntity(book);
  }

  @Get()
  @Roles(UserRole.ADMIN, UserRole.CLASSIC)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({
    summary: 'Récupérer tous les livres (admin: tous, classic: les siens)',
  })
  @ApiResponse({
    status: 200,
    description: 'Liste des livres',
    type: [BookResponseDto],
  })
  @ApiResponse({ status: 401, description: 'Non authentifié' })
  async findAll(@Request() req: RequestWithUser) {
    const books = await this.getBooksUseCase.execute(
      req.user.userId,
      req.user.role as UserRole,
    );
    return books.map((book) => BookResponseDto.fromEntity(book));
  }

  @Get(':id')
  @Roles(UserRole.ADMIN, UserRole.CLASSIC)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Récupérer un livre par son ID' })
  @ApiParam({ name: 'id', description: 'ID du livre' })
  @ApiResponse({
    status: 200,
    description: 'Livre trouvé',
    type: BookResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Non authentifié' })
  @ApiResponse({ status: 403, description: 'Accès non autorisé' })
  @ApiResponse({ status: 404, description: 'Livre non trouvé' })
  async findOne(@Param('id') id: string, @Request() req: RequestWithUser) {
    const book = await this.getBookUseCase.execute(
      id,
      req.user.userId,
      req.user.role as UserRole,
    );
    return BookResponseDto.fromEntity(book);
  }

  @Put(':id')
  @Roles(UserRole.ADMIN, UserRole.CLASSIC)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Mettre à jour un livre' })
  @ApiParam({ name: 'id', description: 'ID du livre' })
  @ApiResponse({
    status: 200,
    description: 'Livre mis à jour',
    type: BookResponseDto,
  })
  @ApiResponse({ status: 401, description: 'Non authentifié' })
  @ApiResponse({ status: 403, description: 'Accès non autorisé' })
  @ApiResponse({ status: 404, description: 'Livre non trouvé' })
  async update(
    @Param('id') id: string,
    @Body() updateBookDto: UpdateBookDto,
    @Request() req: RequestWithUser,
  ) {
    const book = await this.updateBookUseCase.execute(
      id,
      req.user.userId,
      updateBookDto,
    );
    return BookResponseDto.fromEntity(book);
  }

  @Delete(':id')
  @HttpCode(HttpStatus.NO_CONTENT)
  @Roles(UserRole.ADMIN, UserRole.CLASSIC)
  @ApiBearerAuth('JWT-auth')
  @ApiOperation({ summary: 'Supprimer un livre' })
  @ApiParam({ name: 'id', description: 'ID du livre' })
  @ApiResponse({ status: 204, description: 'Livre supprimé' })
  @ApiResponse({ status: 401, description: 'Non authentifié' })
  @ApiResponse({ status: 403, description: 'Accès non autorisé' })
  @ApiResponse({ status: 404, description: 'Livre non trouvé' })
  async remove(@Param('id') id: string, @Request() req: RequestWithUser) {
    await this.deleteBookUseCase.execute(id, req.user.userId);
  }
}
