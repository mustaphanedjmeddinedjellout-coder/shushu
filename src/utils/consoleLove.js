let printed = false;

/**
 * The easter egg for the engineer who inspects everything.
 * Printed once, no matter how many times React re-mounts in dev.
 */
export function printConsoleLove() {
  if (printed) return;
  printed = true;

  console.log(
    '%c❤️',
    'font-size: 42px; line-height: 1.4;'
  );
  console.log(
    `%cHello beautiful.

If you're reading this...

You inspected the code.

Which honestly doesn't surprise me.

I knew you would.

I hope this little project made you smile.

Love,
Your favorite star. ⭐`,
    [
      'color: #FFD166',
      'font-family: Georgia, "Playfair Display", serif',
      'font-size: 14px',
      'line-height: 1.7',
      'text-shadow: 0 0 12px rgba(255, 209, 102, 0.4)',
    ].join(';')
  );
}
