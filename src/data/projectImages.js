import manzarCover from "../assets/projects/manzar-cover.webp";
import manzarVideo from "../assets/projects/manzar-video.webp";
import manzarEditor from "../assets/projects/manzar-editor.webp";
import heicViewerGallery from "../assets/projects/heic-viewer-gallery.webp";
import heicViewerPhoto from "../assets/projects/heic-viewer-photo.webp";
import heicViewerStart from "../assets/projects/heic-viewer-start.webp";
import fenceScreens from "../assets/projects/fence-screens.webp";
import nabzScreens from "../assets/projects/nabz-screens.webp";
import gitTrackAll from "../assets/projects/git-track-all.webp";
import gitTrackRelease from "../assets/projects/git-track-release.webp";
import gitTrackCards from "../assets/projects/git-track-cards.webp";
import jebRuler from "../assets/projects/jeb-ruler.webp";
import jebDistances from "../assets/projects/jeb-distances.webp";
import rootsHome from "../assets/projects/roots-home.webp";
import rootsLab from "../assets/projects/roots-lab.webp";
import rootsDictionary from "../assets/projects/roots-dictionary.webp";
import firstShareShop from "../assets/projects/first-share-shop.webp";
import firstShareLesson from "../assets/projects/first-share-lesson.webp";
import firstShareCompanies from "../assets/projects/first-share-companies.webp";
import haq from "../assets/projects/haq.webp";
import githubPreviewer from "../assets/projects/github-profile-previewer.webp";
import traderos1 from "../assets/traderos1.webp";
import traderos2 from "../assets/traderos2.webp";
import traderos3 from "../assets/traderos3.webp";
import traderos4 from "../assets/traderos4.webp";
import lyca1 from "../assets/lyca1.webp";
import lyca2 from "../assets/lyca2.webp";
import lyca3 from "../assets/lyca3.webp";
import lycaEngagement from "../assets/engagement.webp";
import plexaar from "../assets/plex.webp";
import eventooz from "../assets/eventooz.webp";

/** Screenshots by project slug; the first is the cover. Recover has none: it shows its commands. */
export const projectImages = {
  roots: [rootsHome, rootsLab, rootsDictionary],
  "first-share": [firstShareShop, firstShareLesson, firstShareCompanies],
  manzar: [manzarCover, manzarEditor],
  traderos: [traderos1, traderos2, traderos3, traderos4],
  lyca: [lyca1, lyca2, lyca3, lycaEngagement],
  plexaar: [plexaar],
  eventooz: [eventooz],
  "heic-viewer": [heicViewerGallery, heicViewerPhoto, heicViewerStart],
  fence: [fenceScreens],
  nabz: [nabzScreens],
  "git-track": [gitTrackAll, gitTrackRelease, gitTrackCards],
  jeb: [jebRuler, jebDistances],
  haq: [haq],
  "github-profile-previewer": [githubPreviewer],
};

/** The same video without its camera, for the circle you can drag on Manzar's page. */
export const manzarDemoImage = manzarVideo;

/** Pictures a project's `sections` ask for by name. */
export const sectionImages = { editor: manzarEditor };
