---
title: "AI Listing Photo Editing: What You Can Change and What You Must Disclose"
slug: "ai-listing-photo-editing-rules"
pubDate: 2026-12-28
description: "Where the line sits between fixing a listing photo and altering it, what California's AB 723 requires since January 2026, and how we built RealtyCopilot's photo cleanup around that line."
author: "Vladislav T."
tags: ["ai listing photos", "digitally altered images", "listing photo disclosure"]
seoTitle: "AI Listing Photo Editing: Rules and Disclosure (2026) | CommissionCalc"
faq:
  - q: "Do I have to disclose edited listing photos?"
    a: "In California, yes, when the edit adds, removes or changes elements of the property. AB 723 added Business and Professions Code section 10140.8, which requires a statement that the image was altered and access to the original. Elsewhere, check your state law and your MLS rules."
  - q: "Does adjusting brightness count as digitally altering a photo?"
    a: "Under the California statute, no. Lighting, sharpening, white balance, color correction, angle, straightening, cropping and exposure are excluded when they do not change how the property is represented."
  - q: "Does removing clutter count as altering?"
    a: "The California statute covers edits that remove elements and does not address clutter by name. The careful reading is to treat it as altered: label the photo and keep the original available."
  - q: "Is virtual staging allowed?"
    a: "Adding furniture is an alteration under the California definition, so it needs the disclosure and access to the unaltered image. Your MLS may add its own labeling rules."
  - q: "Is this legal advice?"
    a: "No. This article summarizes public sources as of December 2026. For your own listing, ask your broker, your MLS or an attorney."
---

# AI Listing Photo Editing: What You Can Change and What You Must Disclose

**Disclosure:** RealtyCopilot, mentioned in this article, is made by the team behind CommissionCalc. [How this site is funded](/disclosure/). This article is not legal advice.

AI can now empty a room, repaint a wall or remove a power line from a listing photo in seconds. That is exactly why the rules around listing photos have tightened. This article covers where the line sits between fixing a photo and altering it, what California has required since January 2026, and how we drew that line in our own app.

## Fixing a photo versus altering the property

Two kinds of edit look similar in the software and are very different to a buyer.

- **Fixing the photo.** Brightness, white balance, straightening, cropping. The home looks the way it does on a good day.
- **Altering the property.** Adding or removing furniture, changing the wall color, replacing the lawn, deleting the neighbor's shed or the utility pole. The photo now shows something a buyer will not find at the showing.

The first kind has been normal in real estate photography for decades. The second is what the new rules target.

## What California's AB 723 requires

California Assembly Bill 723 was signed in October 2025 and added section 10140.8 to the Business and Professions Code ([bill text on LegiScan](https://legiscan.com/CA/text/AB723/)). According to the California Regional MLS, it took effect on January 1, 2026 ([CRMLS FAQ](https://kb.crmls.org/knowledgebase/californias-altered-image-law-ca-ab-723-faqs/)). The California Department of Real Estate lists it in its [2025 bill summaries](https://dre.ca.gov/Newsroom/DRE_Updates/2026_05_06_EOY_Bill_Summaries_2025.html).

In plain terms, the statute says:

- **Who.** A real estate broker or salesperson, or a person acting on their behalf.
- **Where.** An advertisement or other promotional material for the sale of real property that includes a digitally altered image.
- **What to show.** A statement that the image has been altered, placed on or next to the image where it is reasonably easy to see, and a link, URL or QR code that leads to the original, unaltered image.
- **On your own website.** If the material is posted on a site the licensee controls, the unaltered version must be included in the posting or linked from it.

### What counts as "digitally altered"

The definition covers an image changed with photo editing software or artificial intelligence to add, remove or change elements. The statute names fixtures, furniture, appliances, flooring, walls, paint color, hardscape, landscape, facade and floor plans. It also covers things outside the property or visible from it, such as streetlights, utility poles, views through windows and neighboring properties.

### What does not count

Edits to lighting, sharpening, white balance, color correction, angle, straightening, cropping and exposure are excluded, along with other common adjustments that do not change how the property is represented.

### Your MLS can ask for more

The statute sets the floor. CRMLS, for example, tells its members to place the original photo right before or right after the altered one in the listing and to label the altered photo in its description, and it describes a warning followed by a $250 fine for listings that are not corrected. Those are MLS rules, not state law, and your MLS may differ.

## The gray area: clutter and personal items

None of the sources above mentions clutter by name. The statute's wording is broad: an edit that removes elements is an alteration. Taking a laundry basket out of a bathroom photo does not change the property, but it does remove something from the image.

Our reading is the careful one. If software removed something from the photo, label it and keep the original one tap away. A buyer who sees the label and the original has nothing to complain about. A buyer who finds out later does.

## Outside California

Other states and MLSs have their own rules, and they are changing. Two things hold almost everywhere:

- The National Association of Realtors Code of Ethics (Article 12) asks members to present a "true picture" in their advertising and marketing.
- Many MLSs have their own rules about photo content and labels for virtual staging.

So the habit that satisfies California is a sound default anywhere: disclose edits that add, remove or change things, and keep the original available.

## A short checklist before you publish

1. Did any edit add, remove or change something in the photo? If yes, label that photo.
2. Can a buyer reach the unaltered photo from the same page?
3. Does the label sit on or right next to the photo, not in a footer?
4. Did you check your MLS rules for where the original must appear?
5. Are the remaining edits only light, color, crop and straightening?

## How we handle it in RealtyCopilot

We built the photo cleanup in [RealtyCopilot](https://realtycopilot.app/app/?utm_source=commission-calc&utm_medium=article&utm_campaign=ai-listing-photo-editing-rules) around this line. You can check it on a [sample listing page](https://realtycopilot.app/l/sample-home-lhetr/): tap "See the original photo" under any picture. The home is not real; its photos were made for the demo.

![A bedroom before and after cleanup: the unmade bed with clothes on it becomes a made bed, the room itself is the same](/images/realtycopilot/photo-cleanup-before-after.jpg)

- The edit is limited to loose clutter, personal items and light. The AI is told never to change walls, floors, windows, fixtures or the view, and it does not add furniture.
- Every result is compared with the original photo. If the room changed, the edit is discarded and the original is used.
- Every tidied photo on the listing page carries a "Digitally altered" label on the photo and a link to the original.
- Cleanup is a switch. Turn it off and every photo is shown exactly as taken.

We label clutter removal even though the statute does not name it, for the reason given above. One limit to know: a RealtyCopilot page is a standalone page, not an MLS entry, so your MLS's own photo rules still apply to what you upload there.

For the full picture of the app, including what it does not do, see our [RealtyCopilot review](/blog/realtycopilot-review/). To see the cleanup as one step of making a listing, see [how to make a listing page from your phone](/blog/listing-page-from-phone-fsbo/).

## Sources

- [AB 723, chaptered text (LegiScan)](https://legiscan.com/CA/text/AB723/)
- [California Department of Real Estate, 2025 end-of-year bill summaries](https://dre.ca.gov/Newsroom/DRE_Updates/2026_05_06_EOY_Bill_Summaries_2025.html)
- [CRMLS: California's altered image law (AB 723) FAQs](https://kb.crmls.org/knowledgebase/californias-altered-image-law-ca-ab-723-faqs/)
