# The initial load and reset180() must agree. A deliberate opt-in is a
# preference, not a new default, so keep it when loading settings/profiles.
edit(677,"opt.voices132?.[k]===true||opt.voices132?.[k]==null&&['live','series','film','radio','dialogue'].includes(k)","opt.voices132?.[k]===true")
edit(677,'Music &amp; Roomtone also controls sung vocals in films and TV. Dialogue has its own switches.', 'All voice channels start off. Turn on only the ones you want. Music &amp; Roomtone includes sung vocals in films and TV.')
