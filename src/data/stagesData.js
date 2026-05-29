const stagesData = {
  1: {
    title: "Network Identification",
    instructions: `1. Open Command Prompt
2. Run:
   ipconfig
3. Find IPv4 Address
4. Write the IP Address on the paper inside envelope.
(This will be used by Student 2)`,
    puzzle: `The stronger I become,
the harder I am remembered.

The weaker I become,
the easier I am stolen.

Who am I?`,
    type: 'single',
    expected: ['password']
  },
  2: {
    title: "Ping Test",
    instructions: `1. Take Student 1 IP address
2. Open Command Prompt
3. Run:
   ping <student1_ip>
   (Example: ping 172.20.x.x)

If ping fails:
Run:
netsh advfirewall firewall add rule name="Allow Ping" protocol=icmpv4 dir=in action=allow

Retry ping.
After successful ping, decode the puzzle below:`,
    puzzle: `People think I am the end.
Yet I secretly offer second chances.

I quietly hold your mistakes
until you truly mean goodbye.

Who am I?`,
    type: 'single',
    expected: ['recyclebin', 'recycle bin']
  },
  3: {
    title: "Department Office Mission",
    instructions: `1. Solve clue
2. Visit department office
3. Collect next clue/envelope from Shalini ma'am
4. Return to lab`,
    puzzle: `I help keep the department moving.
Files, forms and office work know me well.

My name begins with the sound
teachers ask for during noise.

Who am I?`,
    type: 'single',
    placeholder: "Enter faculty name...",
    expected: ['shalini']
  },
  4: {
    title: "System Inspection",
    instructions: `Run:
systeminfo | findstr /C:"OS Name" /C:"OS Manufacturer" /C:"Windows Directory"`,
    type: 'multi_step',
    fields: [
      { id: 'os_name', label: '1. OS Name', expected: ['windows 10', 'windows 11', 'windows'] },
      { id: 'os_manufacturer', label: '2. OS Manufacturer', expected: ['microsoft', 'microsoft corporation'] },
      { id: 'windows_directory', label: '3. Windows Directory', expected: ['c:\\windows', 'windows'] }
    ],
    part2: {
      puzzle: `Gamers worship me.
AI suddenly loves me.

I draw worlds,
yet I also train intelligence.

Who am I?`,
      expected: ['gpu']
    }
  },
  5: {
    title: "Trace Route",
    instructions: `Open Command Prompt
Run:
tracert 8.8.8.8

Wait until "Trace complete." appears.`,
    puzzle: `Hackers in movies love to fake me.
The Matrix would feel familiar.

I am not Batman,
yet part of his name unlocks me.

One click,
and commands obey together.

Who am I?`,
    type: 'single',
    expected: ['bat', 'batchfile', 'batch file']
  },
  6: {
    title: "Final Challenge",
    instructions: `Solve the final puzzle.`,
    puzzle: `I become useless
when alone.

Humans write me.
Machines obey me.

One mistake inside me
can ruin everything.

Who am I?`,
    type: 'single',
    expected: ['code']
  }
};

export default stagesData;
