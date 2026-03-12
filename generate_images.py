"""
OperatorOS -- Image Generation + ImgBB Upload Pipeline
Generates hero and feature images via Kie (Nano Banana 2), uploads to ImgBB.
"""

import os
import sys
import time
import base64
import json
from pathlib import Path

# Force UTF-8 output on Windows
if sys.platform == "win32":
    sys.stdout.reconfigure(encoding="utf-8")  # type: ignore

import requests

KIE_KEY = "d17813ed48ca2b9d141179acfa592199"
IMGBB_KEY = "333a18a482037366807048cfb4b69bf6"
KIE_BASE = "https://api.kie.ai/api/v1"
KIE_HEADERS = {"Authorization": f"Bearer {KIE_KEY}", "Content-Type": "application/json"}

PUBLIC_DIR = Path("public/images")
PUBLIC_DIR.mkdir(parents=True, exist_ok=True)

IMAGES = [
    {
        "id": "hero_dashboard",
        "filename": "hero-dashboard.png",
        "aspect_ratio": "16:9",
        "prompt": (
            "Dark premium SaaS dashboard interface for hospitality operations management, "
            "ultra-deep charcoal black background, glowing electric blue and teal accent colors, "
            "modern minimal UI with KPI stat cards showing revenue metrics, animated bar charts, "
            "inventory data tables with colored status badges, AI alert notification panel with soft glow, "
            "sidebar navigation with subtle icons, glassmorphism card effects, "
            "professional enterprise software aesthetic, cinematic depth of field blur on edges, "
            "soft blue ambient lighting, no text no logos no watermarks"
        ),
    },
    {
        "id": "inventory",
        "filename": "feature-inventory.png",
        "aspect_ratio": "1:1",
        "prompt": (
            "Dark premium mobile and desktop split-screen app interface for bar inventory management, "
            "deep charcoal background, bottle count list with teal and red status indicators, "
            "barcode scanner UI overlay, quantity slider controls, par level progress bars, "
            "electric blue highlighted active row, floating AI suggestion badge, "
            "modern SaaS design language, no text no logos no watermarks"
        ),
    },
    {
        "id": "ordering",
        "filename": "feature-ordering.png",
        "aspect_ratio": "1:1",
        "prompt": (
            "Dark premium SaaS purchase order management interface for restaurant suppliers, "
            "deep dark background, list of supplier orders with delivery status pills in blue teal amber, "
            "one-click order button with electric blue glow, AI smart suggestion card with subtle pulse, "
            "order history timeline on right panel, modern minimal enterprise UI, "
            "glassmorphism surface cards, no text no logos no watermarks"
        ),
    },
    {
        "id": "cost_control",
        "filename": "feature-cost.png",
        "aspect_ratio": "1:1",
        "prompt": (
            "Dark premium analytics dashboard showing beverage cost control and margin tracking, "
            "deep charcoal black background, pour cost percentage gauges by category with teal progress bars, "
            "COGS trend line chart glowing blue, variance heatmap cells in red and green, "
            "KPI cards with up and down arrows, blended cost summary metric large and prominent, "
            "modern financial SaaS design, subtle grid lines, no text no logos no watermarks"
        ),
    },
    {
        "id": "reporting",
        "filename": "feature-reporting.png",
        "aspect_ratio": "1:1",
        "prompt": (
            "Dark premium business intelligence report dashboard for hospitality operations, "
            "deep dark background, weekly performance summary with metric cards in a 2x2 grid, "
            "top variance items ranked list with red and teal delta indicators, "
            "automated report ready banner with soft teal glow, "
            "bar and line combo chart showing revenue vs cost, "
            "modern SaaS design language, cinematic lighting, no text no logos no watermarks"
        ),
    },
]


def generate_kie_image(prompt: str, aspect_ratio: str) -> str:
    """Submit generation job and poll until complete. Returns image URL."""
    print(f"  > Submitting to Kie API (aspect_ratio={aspect_ratio})...")
    resp = requests.post(
        f"{KIE_BASE}/jobs/createTask",
        headers=KIE_HEADERS,
        json={
            "model": "nano-banana-2",
            "input": {
                "prompt": prompt,
                "aspect_ratio": aspect_ratio,
                "resolution": "1K",
                "output_format": "png",
            },
        },
        timeout=30,
    )
    resp.raise_for_status()
    data = resp.json()
    print(f"  > Create response: code={data.get('code')} msg={data.get('msg')}")

    if data.get("code") != 200:
        raise RuntimeError(f"Task creation failed: {data}")

    task_id: str = data["data"]["taskId"]
    print(f"  > Polling task {task_id}...")

    for attempt in range(60):
        time.sleep(5)
        poll_resp = requests.get(
            f"{KIE_BASE}/jobs/recordInfo",
            headers=KIE_HEADERS,
            params={"taskId": task_id},
            timeout=30,
        )
        poll = poll_resp.json()
        state: str = poll.get("data", {}).get("state", "unknown")
        print(f"     [{attempt + 1}] state: {state}")

        if state == "success":
            result_json_str: str = poll["data"]["resultJson"]
            result_data = json.loads(result_json_str)
            # Response shape: {"resultUrls": ["https://..."]}
            if isinstance(result_data, dict):
                result_urls = result_data.get("resultUrls", [])
                if result_urls and isinstance(result_urls, list):
                    found_url: str = result_urls[0]
                    return found_url
                if "url" in result_data:
                    direct_url: str = result_data["url"]
                    return direct_url
            # Flat list of URL strings
            if isinstance(result_data, list) and len(result_data) > 0:
                first = result_data[0]
                if isinstance(first, str):
                    return first
                if isinstance(first, dict) and "url" in first:
                    item_url: str = first["url"]
                    return item_url
            raise RuntimeError(f"Could not extract URL from resultJson: {result_json_str}")

        elif state == "fail":
            raise RuntimeError(f"Image generation failed: {poll['data'].get('failMsg')}")

    raise TimeoutError("Image generation timed out after 300s")


def upload_to_imgbb(image_url: str, name: str) -> str:
    """Download image from URL and upload to ImgBB. Returns ImgBB display URL."""
    print("  > Downloading generated image...")
    img_resp = requests.get(image_url, timeout=60)
    img_resp.raise_for_status()
    img_b64 = base64.b64encode(img_resp.content).decode("utf-8")

    print("  > Uploading to ImgBB...")
    upload_resp = requests.post(
        "https://api.imgbb.com/1/upload",
        data={
            "key": IMGBB_KEY,
            "name": name,
            "image": img_b64,
        },
        timeout=60,
    )
    upload_resp.raise_for_status()
    result = upload_resp.json()
    if not result.get("success"):
        raise RuntimeError(f"ImgBB upload failed: {result}")
    imgbb_url: str = result["data"]["url"]
    return imgbb_url


def save_locally(image_url: str, filename: str) -> str:
    """Save image to public/images/ and return local public path."""
    print(f"  > Saving locally to public/images/{filename}...")
    img_resp = requests.get(image_url, timeout=60)
    img_resp.raise_for_status()
    dest = PUBLIC_DIR / filename
    dest.write_bytes(img_resp.content)
    return f"/images/{filename}"


def main() -> None:
    results: dict[str, dict[str, str]] = {}

    for img in IMAGES:
        print(f"\n{'=' * 60}")
        print(f"Generating: {img['id']}")
        print("=" * 60)

        try:
            # Step 1: Generate via Kie
            kie_url = generate_kie_image(img["prompt"], img["aspect_ratio"])
            print(f"  OK Kie URL: {kie_url}")

            # Step 2: Upload to ImgBB
            imgbb_url = upload_to_imgbb(kie_url, img["id"])
            print(f"  OK ImgBB URL: {imgbb_url}")

            # Step 3: Save locally as fallback
            local_path = save_locally(imgbb_url, img["filename"])
            print(f"  OK Local: {local_path}")

            results[img["id"]] = {
                "imgbb_url": imgbb_url,
                "local_path": local_path,
                "filename": img["filename"],
            }

        except Exception as e:
            print(f"  FAILED: {e}")
            results[img["id"]] = {"error": str(e)}

    # Write results manifest
    manifest_path = PUBLIC_DIR / "manifest.json"
    manifest_path.write_text(json.dumps(results, indent=2), encoding="utf-8")
    print(f"\n\n{'=' * 60}")
    print("COMPLETE -- Image manifest:")
    print(json.dumps(results, indent=2))
    print(f"\nManifest saved to: {manifest_path}")


if __name__ == "__main__":
    main()
