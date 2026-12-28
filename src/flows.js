// What each app does, at a high level: what goes in, the steps, what comes out.
// Keep every line inside what the app's own summary in content.js says. Do not add features here.
export const flows = {
  Atlas: [['SharePoint files', 'Company documents', 'A question'], ['Syncing the documents', 'Finding the right pages', 'Writing the answer'], ['A clear answer', 'Drawn from your documents']],
  'Investor Update Studio': [['Asset data', 'Report template'], ['Filling the template', 'Writing the update', 'Waiting for approval'], ['Approved report', 'Handed to automation']],
  'Project Command Center': [['GitHub projects', 'Live sites'], ['Finding new projects', 'Checking each site', 'Writing them up'], ['One list of every app', 'Health of each site']],
  'AI Usage Dashboard': [['AI providers', 'Projects'], ['Collecting the spend', 'Matching it to projects', 'Adding it up'], ['Spend per provider', 'Spend per project']],
  'Project Request Portal': [['Data requests', 'Report requests'], ['Reading the form', 'Routing the request', 'Sending notices'], ['Request on the board', 'Team notified']],
  'Construction Lifecycle Agent': [['Preconstruction', 'Construction', 'Closeout'], ['Reading the stage', 'Following the project', 'Moving to the next stage'], ['One view of the project', 'Start to closeout']],
  FieldLog: [['Site notes', 'No signal'], ['Saving on the device', 'Working offline', 'Keeping the log'], ['Complete site log', 'Works without signal']],
  'Meeting Transcriber': [['Meeting video', 'Meeting audio'], ['Listening', 'Writing the transcript', 'Writing the notes'], ['Full transcript', 'Meeting notes']],
  'Deal Radar': [['Deal sources', 'What you look for'], ['Watching the sources', 'Reading each deal', 'Checking the fit'], ['Deals that fit', 'The rest set aside']],
  'Marketing Attribution Dashboard': [['Ads', 'Leads', 'Warehouse data'], ['Joining the records', 'Tracing each lead', 'Building the view'], ['Which ad brought each lead', 'One dashboard']],
  'AI Agent Legion': [['A question', 'Agents', 'Tools'], ['Choosing a tool', 'Querying the warehouse', 'Reading the result'], ['An answer', 'From live data']],
  'Doodle Kingdom': [['A photo', 'A small finger', 'No internet'], ['Finding the outlines', 'Making the page', 'Getting the colours out'], ['A page to colour', 'English or Filipino']],
  'Pivren OS': [['Visitor answers', 'Contact details'], ['Asking step by step', 'Blocking bots', 'Saving the lead'], ['Qualified lead', 'Email sent']],
  Bloom: [['Your day', 'Your tasks'], ['Taking it in', 'Putting it in order', 'Laying it out'], ['A clearer day']],
  Strafe: [['A code change'], ['Reading the change', 'Looking for problems', 'Writing the review'], ['Review comments']],
}
