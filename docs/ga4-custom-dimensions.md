# GA4 Custom Dimensions Setup

## mansion_name — Event-scoped Custom Dimension

The `mansion_name` parameter is sent with every `mint_click` and `mint_success`
event from this app. To make it visible in **standard GA4 reports**
(Engagement, Conversions, etc.) and not just Explore reports, it must be
registered as a custom dimension in the GA4 property settings.

### Steps (one-time, done in the GA4 UI)

1. Open [Google Analytics](https://analytics.google.com) and select the
   **Mansions of the Moon** property.
2. In the left sidebar click **Configure** → **Custom definitions**.
3. Click **Create custom dimension** (top-right).
4. Fill in the form:

   | Field           | Value          |
   | --------------- | -------------- |
   | Dimension name  | `mansion_name` |
   | Scope           | **Event**      |
   | Description     | Name of the mansion NFT associated with a mint event |
   | Event parameter | `mansion_name` |

5. Click **Save**.

GA4 may take up to 24 hours to begin populating the dimension in standard
reports. Once active, `mansion_name` will appear as a dimension you can add
to any standard report or use as a filter/breakdown.

### Events that carry this parameter

| Event name      | Parameters sent                      |
| --------------- | ------------------------------------ |
| `mint_click`    | `mansion_id`, `mansion_name`         |
| `mint_success`  | `mansion_id`, `mansion_name`         |

Both events are fired from:
- `components/mansion-mint-panel.tsx` (mint_click)
- `components/mint-modal.tsx` (mint_success)

GA4 property ID is read from the `NEXT_PUBLIC_GA_ID` environment variable
configured in this Replit project.
