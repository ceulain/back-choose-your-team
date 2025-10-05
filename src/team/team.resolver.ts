import { Query, Resolver } from '@nestjs/graphql';

@Resolver()
export class TeamResolver {
  @Query(() => String)
  getHello(): string {
    return 'I am a Barth Coach';
  }
}
