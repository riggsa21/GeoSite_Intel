# Website-ready Kasson Road demonstration

Open index.html locally to preview. Upload the entire folder to a path such as `/climate-demo/` on your website. Keep assets/, style.css and demo.js alongside index.html. No framework, external library, tracking, network API or build step is required.

This is a new responsive presentation, not a published change to your current website. Page text is native HTML for phone readability and accessibility. The two comparison cards stack below 700 px. Winter/summer buttons update the shadow overlays and plain-language explanation. The checkbox hides/shows actual computed building ground-shadow silhouettes. Enlarge opens a native dialog, with keyboard Escape support and focus returning to its button.

To place it inside an existing page:

```html
<iframe
  src="/climate-demo/index.html"
  title="Kasson Road: ordinary and sun-aware home placement"
  style="width:100%;height:2400px;border:0"
  loading="lazy">
</iframe>
```

Adjust iframe height to your page; mobile cards stack and may require more height. A direct link to the full page avoids nested scrolling. For a native website section, copy the contents of main.demo into your page, include style.css and demo.js plus assets/shadows.js, and include the dialog element. The CSS is intended for this standalone page; scope it to your site component before merging into an existing design system.

The source QGIS geometry is unchanged from the conventional comparison. Map images intentionally omit technical grids, contours, candidate outlines and modeled drainage; detailed analysis maps remain in the separate QGIS packages. The overlay paths are season-specific ground shadows exported using exactly the same map extent as each image. Wind is described in text rather than repeated arrows, so it does not compete with the building comparison.

The concept demonstrates placement/orientation. It does not yet implement a vegetation, facade, windbreak or overhang design, and does not claim energy savings or validated comfort improvements. The expandable source/limitations text is included in the page. Keep that context when adapting it for the website.

Source: supplied A5/A9 county parcel geometry, USGS terrain, county aerial and January–August 2025 KTVC CSV. Seasonal wind summaries use January–February and June–August only. Building-cast shadows are level-ground solstice-noon approximations. No tree shade or indoor thermal behavior is modeled.
