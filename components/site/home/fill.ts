import { IntlMessageFormat } from "intl-messageformat";

/**
 * Formats a message passed from a server component as its raw ICU text (functions cannot
 * cross to the client), e.g. `"of {goal}"` or a `{count, plural, …}` message.
 */
export function fill(message: string, locale: string, values: Record<string, string | number>): string {
  try {
    return String(new IntlMessageFormat(message, locale).format(values));
  } catch {
    return message;
  }
}
