import { container as globalContainer, DependencyContainer } from 'tsyringe';
import { CommandBus, QueryBus, EventBus } from '@domusjs/core';
import { Logger } from '@domusjs/core';

import { InMemoryCommandBus } from '../bus/command-bus/in-memory-command-bus';
import { InMemoryQueryBus } from '../bus/query-bus/in-memory-query-bus';
import { InMemoryEventBus } from '../bus/event-bus/in-memory-event-bus';
import { PinoLogger } from '../logger/pino-logger';

export interface DomusOverrides {
  container?: DependencyContainer;
  commandBus?: CommandBus;
  queryBus?: QueryBus;
  eventBus?: EventBus;
  logger?: Logger;
}

export function registerDomusCore(overrides: DomusOverrides = {}): void {

  const ioContainer = overrides.container || globalContainer;

  // CommandBus
  ioContainer.register<CommandBus>('CommandBus', {
    useValue: overrides.commandBus ?? new InMemoryCommandBus(),
  });

  // QueryBus
  ioContainer.register<QueryBus>('QueryBus', {
    useValue: overrides.queryBus ?? new InMemoryQueryBus(),
  });

  // EventBus
  ioContainer.register<EventBus>('EventBus', {
    useValue: overrides.eventBus ?? new InMemoryEventBus(),
  });

  // Logger
  ioContainer.register<Logger>('Logger', {
    useValue: overrides.logger ?? new PinoLogger(),
  });
}
