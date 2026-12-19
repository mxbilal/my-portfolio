/** A command line tool's cover: its real commands, and what each one is for. */
const Commands = ({ title, commands }) => (
  <div className="w-full h-full rounded-lg bg-[#141416] border border-white/10 p-5 sm:p-8 flex items-center">
    <dl className="m-0 w-full grid gap-4 sm:gap-5" aria-label={`${title} commands`}>
      {commands.map(([command, purpose]) => (
        <div key={command}>
          <dt className="font-mono text-sm sm:text-base text-primaryText break-words">
            <span className="text-themeBlue select-none">&gt; </span>
            {command}
          </dt>
          <dd className="m-0 mt-1 pl-[2ch] font-fontParagraph text-sm text-secondaryText">{purpose}</dd>
        </div>
      ))}
    </dl>
  </div>
);

export default Commands;
