# T3 Code keyboard shortcuts

[Open the searchable reference](https://ninerf.github.io/t3-code-shortcuts/) · Windows and macOS · T3 Code 0.1.19-nightly.20261230.7019

On Mac, Cmd means ⌘, Option means ⌥ and Ctrl means ⌃ Control. Use Fn with function keys if your keyboard requires it.

**Quick access** · Open the command palette with `Ctrl+K` or `Cmd+K`. Change bindings under **Settings → Keybindings** with `Ctrl+,` or `Cmd+,`.

## Start and find

Use these outside the terminal. Find searches the focused pane.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Open or close the command palette | `Ctrl+K` | `Cmd+K` | Type > to show actions only. |
| Start a thread | `Ctrl+N` or `Ctrl+Shift+O` | `Cmd+N` or `Cmd+Shift+O` | Uses your new-thread settings. |
| Start a local thread | `Ctrl+Shift+N` | `Cmd+Shift+N` |  |
| Start without a project | `Ctrl+Alt+N` | `Cmd+Option+N` |  |
| Find a file | `Ctrl+P` | `Cmd+P` |  |
| Search the project | `Ctrl+Shift+F` | `Cmd+Shift+F` |  |
| Find in the current thread | `Ctrl+F` | `Cmd+F` | Searches messages and plans. A focused preview or diff handles Find first. |
| Open in your favorite editor | `Ctrl+O` | `Cmd+O` | Also available from a terminal. |
| Open settings | `Ctrl+,` | `Cmd+,` | Desktop. Choose Keybindings to change a shortcut. |

## Send and queue

These shortcuts assume Enter sends. If Settings → Chat → Send shortcut requires Ctrl+Enter or Cmd+Return, add Shift to send and advance, change the follow-up action or start in the background.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Send the prompt | `Enter` | `Return` | While running, use your default follow-up action. |
| Insert a new line | `Shift+Enter` | `Shift+Return` |  |
| Send and go to the next thread | `Ctrl+Enter` | `Cmd+Return` | Idle thread. Queued or background work can keep you here. |
| Switch between queue and steer for one message | `Ctrl+Enter` | `Cmd+Return` | While a turn runs. Uses the opposite of your default. |
| Start in the background | `Ctrl+Enter` | `Cmd+Return` | New draft. Leaves you in a fresh draft. |
| Start in the background with Alt or Option | `Ctrl+Alt+Enter` | `Cmd+Option+Return` | New draft. |
| Send and open a new draft | `Ctrl+Alt+Enter` | `Cmd+Option+Return` | Existing thread. |
| Send the first queued message | `Ctrl+Enter` | `Ctrl+Return` | Use physical Ctrl on both platforms. On Windows, leave the composer empty or move focus outside text fields. On Mac it also works while typing. Outside the terminal. |
| Send the first queued message while typing | `Ctrl+Shift+Enter` | `Cmd+Shift+Return` | Outside the terminal. Check your Send shortcut setting if this also matches another action. |
| Edit the last queued message | `Alt+↑` | `Option+↑` | Place the caret at the start of the composer. |
| Stop the running turn | `Esc` | `Esc` | Focus the empty composer or leave text fields, preview and terminal. Esc closes an open menu, dialog or Find bar first. |
| Stash the draft | `Ctrl+S` | `Cmd+S` | Outside the terminal. |
| Start or finish dictation | `Ctrl+Shift+D` | `Cmd+Shift+D` | Outside the terminal. Esc discards the recording. |

## Models and workspace settings

Open the picker outside the terminal. On desktop, the number shortcuts select models while the picker is open.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Open or close the model picker | `Ctrl+Shift+M` | `Cmd+Shift+M` |  |
| Choose model 1–9 | `Ctrl+1–9` | `Cmd+1–9` | Model picker open. |
| Previous provider | `Ctrl+Shift+↑` | `Cmd+Shift+↑` | Model picker open. |
| Next provider | `Ctrl+Shift+↓` | `Cmd+Shift+↓` | Model picker open. |
| Move to providers | `←` or `Shift+Tab` | `←` or `Shift+Tab` | In the model picker. Use → to return or open effort levels. |
| Move and choose | `↑` or `↓ then Enter` | `↑` or `↓ then Return` | In the model picker. |
| Choose host or environment | `Ctrl+Shift+H` | `Cmd+Shift+H` |  |
| Choose reasoning effort | `Ctrl+Shift+E` | `Cmd+Shift+E` |  |
| Decrease effort | `Ctrl+Shift+,` | `Ctrl+Shift+,` | Physical Ctrl on Mac too. Outside previews and other text fields. |
| Increase effort | `Ctrl+Shift+.` | `Ctrl+Shift+.` | Physical Ctrl on Mac too. Outside previews and other text fields. |
| Choose permissions mode | `Ctrl+Shift+A` | `Cmd+Shift+A` |  |
| Choose workspace mode | `Ctrl+Shift+X` | `Cmd+Shift+X` |  |
| Reuse the previous worktree | `Ctrl+Shift+L` | `Cmd+Shift+L` |  |
| Choose a Git branch | `Ctrl+Shift+G` | `Cmd+Shift+G` |  |

## Threads and history

The desktop Tab shortcuts follow sidebar order. Use Back and Forward to retrace your navigation.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Open visible thread 1–9 | `Ctrl+1–9` | `Cmd+1–9` | Desktop, with the model picker closed. |
| Next thread | `Ctrl+Tab` | `Ctrl+Tab` | Desktop. Use Ctrl on Mac too. |
| Previous thread | `Ctrl+Shift+Tab` | `Ctrl+Shift+Tab` | Desktop. Use Ctrl on Mac too. |
| Previous thread with brackets | `Ctrl+Shift+[` | `Cmd+Shift+[` | On Mac, focus outside the terminal. |
| Next thread with brackets | `Ctrl+Shift+]` | `Cmd+Shift+]` | On Mac, focus outside the terminal. |
| Go back | `Ctrl+[` | `Cmd+[` | Outside the terminal. |
| Go forward | `Ctrl+]` | `Cmd+]` | Outside the terminal. |
| Pin or unpin the thread | `Ctrl+Shift+P` | `Cmd+Shift+P` | Outside the terminal. |
| Settle the thread | `Ctrl+Shift+S` | `Cmd+Shift+S` | Outside the terminal. |
| Undo a recent sidebar action | `Ctrl+Z` | `Cmd+Z` | Within five seconds, outside the terminal and text fields. |
| Copy a link or thread reference | `Ctrl+Shift+C` | `Cmd+Shift+C` | Outside the terminal. Copies the applicable right-panel link, such as a PR URL, or a thread reference. |
| Copy the pull request number | `Ctrl+Shift+K` | `Cmd+Shift+K` | Open PR, outside the terminal. |
| Rename the focused thread | `F2` | `F2` | Focus its sidebar row. Enter or Space opens the thread. |

## Panels and focus

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Show or hide the sidebar | `Ctrl+B` | `Cmd+B` | Windows leaves Ctrl+B to the terminal when focused. |
| Show or hide the thread panel | `Ctrl+Shift+B` | `Cmd+Shift+B` | Outside the terminal. |
| Show or hide the right panel | `Ctrl+Alt+B` | `Cmd+Option+B` |  |
| Maximize or restore the right panel | `Ctrl+Alt+E` | `Cmd+Option+E` |  |
| Open a right-panel tab | `Ctrl+T` | `Cmd+T` | Right panel open, outside the terminal. |
| Close the active tab or selected tabs | `Ctrl+W` | `Cmd+W` | Outside the terminal. Browsers may intercept this. |
| Reopen the last closed tab | `Ctrl+Shift+T` | `Cmd+Shift+T` | Reopened browser tabs start fresh. |
| Show or hide the diff | `Ctrl+D` | `Cmd+D` | Outside the terminal. |
| Focus the next workspace area | `F6` or `Ctrl+F6` | `F6` or `Cmd+F6` |  |
| Focus the previous workspace area | `Shift+F6` or `Ctrl+Shift+F6` | `Shift+F6` or `Cmd+Shift+F6` |  |

## Terminal

Focus the terminal for every action except Toggle. On Mac, the bracket shortcuts switch terminals while the terminal has focus. Elsewhere they switch threads.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Toggle the terminal | `Ctrl+J` | `Cmd+J` |  |
| New terminal | `Ctrl+N` | `Cmd+N` |  |
| Split the terminal | `Ctrl+D` | `Cmd+D` |  |
| Split vertically | `Ctrl+Shift+D` | `Cmd+Shift+D` |  |
| Previous terminal | `Ctrl+Alt+[` | `Cmd+Shift+[` | Requires terminal focus. |
| Next terminal | `Ctrl+Alt+]` | `Cmd+Shift+]` | Requires terminal focus. |
| Close the focused terminal | `Ctrl+W` | `Cmd+W` |  |

## Preview and Find

Focus the preview to use its shortcuts. A desktop browser page may intercept Find. In that case use its menu.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Show or hide the preview | `Ctrl+Shift+J` | `Cmd+Shift+J` | Works outside the preview too. |
| Focus the URL bar | `Ctrl+L` | `Cmd+L` |  |
| Refresh the preview | `Ctrl+R` | `Cmd+R` |  |
| Find on a page or in a PDF | `Ctrl+F` | `Cmd+F` | Desktop browser tab or PDF pane. |
| Zoom in | `Ctrl+=` or `Ctrl++` | `Cmd+=` or `Cmd++` |  |
| Zoom out | `Ctrl+-` | `Cmd+-` |  |
| Reset zoom | `Ctrl+0` | `Cmd+0` |  |
| Find in loaded changes | `Ctrl+F` | `Cmd+F` | Focus a diff or PR Code tab. |
| Next or previous match | `Enter` or `Shift+Enter` | `Return` or `Shift+Return` | In thread Find. Esc closes Find. |
| Leave the streamed browser page | `Shift+Esc` | `Shift+Esc` |  |
| Toggle image zoom | `Enter` | `Return` | In the image viewer. Use + and − to zoom, 0 to fit. |

## Usage and appearance

Open Usage outside the terminal. Its view and time shortcuts apply while the Usage page is open.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Show or hide Usage | `Ctrl+U` | `Cmd+U` |  |
| Show cost | `C` | `C` |  |
| Show tokens | `T` | `T` |  |
| Show limits | `L` | `L` |  |
| Past 24 hours | `Ctrl+Shift+1` | `Cmd+Shift+1` |  |
| Past 7 days | `Ctrl+Shift+2` | `Cmd+Shift+2` |  |
| Past 30 days | `Ctrl+Shift+3` | `Cmd+Option+3` |  |
| Past 90 days | `Ctrl+Shift+4` | `Cmd+Option+4` |  |
| Choose a theme | `Ctrl+Alt+A` | `Cmd+Option+A` | Outside the terminal. |
| Cycle appearance | `Ctrl+Alt+Shift+A` | `Cmd+Option+Shift+A` | Outside the terminal. |
| Toggle the theme editor | `Ctrl+Alt+Shift+T` | `Cmd+Option+Shift+T` |  |

## Desktop and editing

These menu and feature shortcuts are separate from the 102 configurable rules. The focused editor can handle a key first.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Paste as plain text | `Ctrl+Shift+V` | `Cmd+Shift+V` | Keeps a large paste inline in the composer. |
| Cut, copy or paste | `Ctrl+X, Ctrl+C, Ctrl+V` | `Cmd+X, Cmd+C, Cmd+V` |  |
| Select all | `Ctrl+A` | `Cmd+A` |  |
| Undo text editing | `Ctrl+Z` | `Cmd+Z` |  |
| Redo text editing | `Ctrl+Y` | `Cmd+Shift+Z` |  |
| Save a citation comment | `Enter` | `Return` | Add Shift for a new line. |
| Save and send a citation | `Ctrl+Enter` | `Cmd+Return` |  |
| Reload the app | `Ctrl+R` | `Cmd+R` | Outside the preview. |
| Force reload | `Ctrl+Shift+R` | `Cmd+Shift+R` |  |
| Zoom the app in | `Ctrl+=` or `Ctrl++` | `Cmd+=` or `Cmd++` | Also supports numpad + and, on Mac, Cmd+Shift+=. |
| Zoom the app out | `Ctrl+-` | `Cmd+-` | Also supports numpad − with the same modifier. |
| Reset app zoom | `Ctrl+0` | `Cmd+0` | Also supports numpad 0 with the same modifier. |
| Toggle full screen | `F11` | `Ctrl+Cmd+F` |  |
| Toggle developer tools | `Ctrl+Shift+I` | `Cmd+Option+I` |  |
| Close focused developer tools | `Ctrl+W` | `Cmd+W` |  |
| Hide T3 Code | — | `Cmd+H` |  |
| Hide other apps | — | `Cmd+Option+H` |  |
| Minimize the window | — | `Cmd+M` | Mac menu shortcut. |
| Capture a window with Snapshot | `Both Shift keys` | `Both Shift keys` | Optional. Enable Snapshot first. Press both Shift keys together in the other app. |
| Quit T3 Code | `Ctrl+Q` | `Cmd+Q` | Default Hold mode accepts a 1.2-second hold or two presses within 0.5 seconds. |

## File explorer and selection

Use these with focus in the file tree. Editing and context actions depend on permissions.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Move through items | `↑` or `↓` | `↑` or `↓` |  |
| Expand or move into a folder | `→` | `→` |  |
| Collapse or move to the parent | `←` | `←` |  |
| Go to the first or last item | `Home` or `End` | `Home` or `End` |  |
| Extend the selection | `Shift+↑` or `Shift+↓` | `Shift+↑` or `Shift+↓` |  |
| Toggle the focused item’s selection | `Ctrl+Space` | `Cmd+Space` | The operating system may reserve this combination. |
| Select all visible items | `Ctrl+A` | `Cmd+A` |  |
| Search the tree | `Type a letter` or `digit` | `Type a letter` or `digit` | Use ↑ and ↓ to move, Enter to select and Esc to close. |
| Rename an item | `F2` | `F2` |  |
| Open the context menu | `Shift+F10` or `Menu` | `Shift+F10` | Also works on supported sidebar rows. |

## Code editor

These apply when the embedded code editor handles the keys. Read-only views limit editing commands.

| Action | Windows | Mac | When it works |
|---|---|---|---|
| Indent or outdent | `Tab` or `Shift+Tab` | `Tab` or `Shift+Tab` | In the theme code editor, Esc then Tab moves focus out. |
| Decrease or increase indentation | `Ctrl+[` or `Ctrl+]` | `Cmd+[` or `Cmd+]` |  |
| Undo or redo | `Ctrl+Z` or `Ctrl+Shift+Z` | `Cmd+Z` or `Cmd+Shift+Z` | Windows also accepts Ctrl+Y. |
| Find | `Ctrl+F` | `Cmd+F` |  |
| Find and replace | `Ctrl+Alt+F` | `Cmd+Option+F` |  |
| Find the next match | `Ctrl+D` | `Cmd+D` |  |
| Move a line up or down | `Alt+↑` or `Alt+↓` | `Option+↑` or `Option+↓` | Mac also accepts Ctrl+Option+P or Ctrl+Option+N. |
| Copy a line up or down | `Shift+Alt+↑` or `Shift+Alt+↓` | `Shift+Option+↑` or `Shift+Option+↓` |  |
| Insert a blank line | `Ctrl+Enter` | `Cmd+Return` |  |
| Toggle a line comment | `Ctrl+/` | `Cmd+/` |  |
| Toggle a block comment | `Shift+Alt+A` | `Shift+Option+A` |  |
| Go to document start or end | `Ctrl+Home` or `Ctrl+End` | `Cmd+↑` or `Cmd+↓` | Add Shift to select. Mac also accepts Cmd+Home or Cmd+End. |
| Delete to the end of the line | — | `Ctrl+K` |  |
| Simplify the selection | `Esc` | `Esc` |  |

## Commands without assigned keys

Assign these under Settings → Keybindings. Thread pop-out also requires the desktop Labs option.

| Action | Command ID |
|---|---|
| Next recently visited thread | `thread.recent.next` |
| Previous recently visited thread | `thread.recent.previous` |
| Cycle hosts | `composer.cycleHost` |
| Cite selected assistant text | `chat.citeSelection` |
| Previous prompt in the thread | `thread.previousTurn` |
| Next prompt in the thread | `thread.nextTurn` |
| Mark the thread read or unread | `thread.toggleRead` |
| Pop out or restore a thread window | `thread.popout` |
| Regenerate the thread title | `thread.regenerateTitle` |
